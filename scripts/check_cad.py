"""Read the STEP assemblies using cadquery-ocp and compare solid counts."""
from pathlib import Path
from OCP.STEPControl import STEPControl_Reader
from OCP.IFSelect import IFSelect_RetDone
from OCP.TopAbs import TopAbs_SOLID
from OCP.TopExp import TopExp_Explorer
from OCP.BRepCheck import BRepCheck_Analyzer
import xml.etree.ElementTree as ET

for source in sorted(Path("models").glob("*/*.txt")):
    ET.parse(source.with_suffix(".svg"))
    reader = STEPControl_Reader()
    assert reader.ReadFile(str(source.with_suffix(".step"))) == IFSelect_RetDone
    assert reader.TransferRoots()
    explorer = TopExp_Explorer(reader.OneShape(), TopAbs_SOLID)
    count = bad = 0
    while explorer.More():
        count += 1
        bad += not BRepCheck_Analyzer(explorer.Current()).IsValid()
        explorer.Next()
    print(source, count, "solids;", bad, "invalid", flush=True)
    assert count == sum(" = " in s for s in source.read_text().splitlines())
    assert bad == 0, source
