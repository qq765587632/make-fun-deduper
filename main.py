import sys

def main():
    with open(sys.argv[1], "rb") as f:
        data = f.read()
    lines = data.split(b"\n")
    if lines and lines[-1] == b"":
        lines.pop()
    last = {}
    for i, line in enumerate(lines):
        last[line] = i
    kept = [line for i, line in enumerate(lines) if last[line] == i]
    sys.stdout.buffer.write(b"\n".join(kept) + (b"\n" if kept else b""))

if __name__ == "__main__":
    main()
