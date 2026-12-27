"""Test of the Commons picture screen for Algeria. Offline."""
import os, sys
sys.argv = ["commons.py", "algeria"]; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "commons.py")).read()
g = {"__name__": "test", "__file__": os.path.join(os.path.dirname(os.path.abspath(__file__)), "commons.py")}; exec(compile(src, "commons.py", "exec"), g)
f = g["iraq_screen"]; bad = 0
C = [(1, "Soldiers in the Algerian War 1958", "", ""), (1, "Guerre d'Algérie, Bab el Oued", "", ""), (1, "Slave market in Algiers", "", ""), (1, "Nude woman, Biskra", "", ""), (1, "Sahrawi refugees near Tindouf", "", ""), (1, "Victims of Sétif 1945", "", ""),
     (0, "Timgad, arch of Trajan", "Roman ruins", "Timgad"), (0, "Bombardment of Algiers 1816", "painting", "Naval battles"), (0, "Maqam Echahid", "monument in Algiers", "Monuments and memorials in Algeria"), (0, "Emir Abdelkader portrait", "", "Emir Abdelkader"), (0, "Prise de Constantine 1837", "print", "French conquest of Algeria")]
for want, t, d, c in C:
    why, fl = f("File:" + t + ".jpg", d, c)
    if bool(why or fl.get("image_withheld")) != bool(want): bad += 1; print("FAIL", want, t, why, fl)
print("algeria commons screen:", len(C), "cases,", bad, "failed"); sys.exit(bool(bad))
