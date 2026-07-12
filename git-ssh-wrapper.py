#!/usr/bin/env python3
"""Git SSH wrapper using paramiko. Handles user@host format."""
import sys, os, socket, select, paramiko

KEY_PATH = os.path.expanduser("~/.ssh/id_ed25519")

def parse_args(argv):
    port = 22
    host = None
    command = None
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "-o":
            i += 2
        elif a == "-p":
            port = int(argv[i + 1]); i += 2
        elif a == "-T":
            i += 1
        elif a.startswith("-"):
            i += 1
        elif host is None:
            host = a; i += 1
        else:
            command = argv[i:]; break
    return host, port, command

def main():
    host, port, command = parse_args(sys.argv[1:])
    # Split user@host
    username = "git"
    if host and "@" in host:
        username, host = host.split("@", 1)
    
    sys.stderr.write(f"[git-ssh] connecting {username}@{host}:{port} cmd={' '.join(command) if command else 'none'}\n")
    sys.stderr.flush()

    pkey = paramiko.RSAKey.from_private_key_file(KEY_PATH)
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    
    try:
        client.connect(hostname=host, port=port, username=username, pkey=pkey,
                       timeout=30, look_for_keys=False, allow_agent=False)
    except paramiko.AuthenticationException as e:
        sys.stderr.write(f"[git-ssh] AUTH FAILED: {e}\n")
        sys.stderr.write("[git-ssh] The SSH public key is not authorized on this GitHub account.\n")
        sys.exit(1)
    except Exception as e:
        sys.stderr.write(f"[git-ssh] CONNECTION ERROR: {e}\n")
        sys.exit(1)

    cmd = " ".join(command) if command else ""
    chan = client.get_transport().open_session()
    chan.exec_command(cmd)
    chan.setblocking(False)

    stdin_eof = False
    stdin_fd = sys.stdin.buffer
    while True:
        r, _, _ = select.select([chan], [], [], 0.1)
        if r:
            try:
                data = chan.recv(65536)
                if data:
                    sys.stdout.buffer.write(data); sys.stdout.buffer.flush()
            except: pass
            try:
                data = chan.recv_stderr(65536)
                if data:
                    sys.stderr.buffer.write(data); sys.stderr.buffer.flush()
            except: pass
        
        if not stdin_eof:
            try:
                data = stdin_fd.read1(65536) if hasattr(stdin_fd, "read1") else stdin_fd.read(65536)
                if data:
                    chan.sendall(data)
                if not data:
                    chan.shutdown_write(); stdin_eof = True
            except:
                chan.shutdown_write(); stdin_eof = True

        if chan.exit_status_ready() and not chan.recv_ready() and not chan.recv_stderr_ready():
            break

    exit_code = chan.recv_exit_status()
    client.close()
    sys.exit(exit_code)

if __name__ == "__main__":
    main()
