# Fight IQ site update 8: original hero kept, launch video removed,
# medium-length scroll sentence. Run from ~/Desktop/fightiq-site
# (after restoring the hero with git, see the steps)
import pathlib, re

ok = True
NEW_SENTENCE = "Your footage already holds the answers. Fight IQ breaks down every round so you stop repeating mistakes. Time to fight smarter."

def report(path, label, done):
    global ok
    print(f"  {'ok  ' if done else 'FAIL'} {path}: {label}")
    if not done:
        ok = False

path = "app/components/mobile/MobileLanding.tsx"
p = pathlib.Path(path)
if not p.exists():
    report(path, "file not found", False)
else:
    s = p.read_text()
    report(path, "original gradient hero in place", "#3b076499" in s and "HeroMotion" not in s and "HeroBelts" not in s)

    # 1. "Watch our launch video" link removed
    s2, n = re.subn(r'\n?[ \t]*<a href="#m-trailer"[\s\S]*?</a>', "", s, count=1)
    if n:
        s = s2
        report(path, "launch video link removed", True)
    else:
        report(path, "launch video link (already gone)", 'href="#m-trailer"' not in s)

    # 2. Launch video block removed
    a = s.find("{/* Launch video */}")
    if a < 0:
        a = s.find('<section id="m-trailer"')
    if a < 0:
        report(path, "launch video block (already gone)", "launch-video" not in s)
    else:
        b = s.find("</section>", a)
        if b < 0:
            report(path, "launch video block (couldn't find its end)", False)
        else:
            line_start = s.rfind("\n", 0, a)
            s = s[:line_start] + s[b + len("</section>"):]
            report(path, "launch video block removed", "launch-video" not in s)
    p.write_text(s)

# 3. New sentence under the hero
done = False
for path in ["app/components/mobile/ScrollWords.tsx", "app/components/mobile/MobileLanding.tsx"]:
    q = pathlib.Path(path)
    if not q.exists():
        continue
    t = q.read_text()
    if NEW_SENTENCE in t:
        report(path, "sentence (already done)", True)
        done = True
        break
    t2, n = re.subn(r"Hours of sparring footage[\s\S]*?fight smarter\.", NEW_SENTENCE, t, count=1)
    if n == 0:
        t2, n = re.subn(r"Stop guessing\. Start fighting smarter\.", NEW_SENTENCE, t, count=1)
    if n:
        q.write_text(t2)
        report(path, "new sentence in place", True)
        done = True
        break
if not done:
    report("ScrollWords", "couldn't find the old sentence", False)

# 4. Video files no longer used
still_used = any("launch-video" in f.read_text() for f in pathlib.Path("app").rglob("*.tsx"))
for name in ["public/launch-video.mp4", "public/launch-video-v2.mp4"]:
    v = pathlib.Path(name)
    if v.exists() and not still_used:
        v.unlink()
        report(name, "deleted (not used anymore)", True)

print()
print("All done." if ok else "Some steps FAILED, send me the lines marked FAIL.")
