# Fight IQ site update 11: new top block on the home page (HeroV2).
# Run from ~/Desktop/fightiq-site. Keeps a backup of the old home page file.
import pathlib, re, shutil

ok = True
def report(path, label, done):
    global ok
    print(f"  {'ok  ' if done else 'FAIL'} {path}: {label}")
    if not done:
        ok = False

hv = pathlib.Path("app/components/mobile/HeroV2.tsx")
report(str(hv), "new top block file found", hv.exists())

path = "app/components/mobile/MobileLanding.tsx"
p = pathlib.Path(path)
if not p.exists():
    report(path, "file not found", False)
else:
    s = p.read_text()
    if "<HeroV2" in s:
        report(path, "new top block (already in place)", True)
    else:
        mark = s.find("#3b076499")
        start = s.rfind("<section", 0, mark) if mark >= 0 else -1
        if start < 0:
            report(path, "couldn't find the current top block", False)
        else:
            # find the matching </section>, allowing for sections inside it
            depth, i, end = 0, start, -1
            for m in re.finditer(r"<section\b|</section>", s[start:]):
                depth += 1 if m.group(0) == "<section" else -1
                if depth == 0:
                    end = start + m.end()
                    break
            if end < 0:
                report(path, "couldn't find the end of the top block", False)
            else:
                shutil.copy(p, "MobileLanding.backup.txt")
                s = s[:start] + "<HeroV2 />" + s[end:]
                if 'import HeroV2 from "./HeroV2";' not in s:
                    lines = s.split("\n")
                    j = max(k for k, l in enumerate(lines) if l.startswith("import "))
                    lines.insert(j + 1, 'import HeroV2 from "./HeroV2";')
                    s = "\n".join(lines)
                p.write_text(s)
                report(path, "top block replaced (old file saved as MobileLanding.backup.txt)", True)

print()
print("All done." if ok else "Some steps FAILED, send me the lines marked FAIL.")
