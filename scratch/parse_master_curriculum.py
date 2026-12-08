import openpyxl, json, os

excel_path = r'c:\Users\TINKERING LAB\vidya-web\vidyastem\data\Vidya_STEM_Tinkering_Master_Curriculum\Vidya_STEM_Tinkering_Master_Curriculum (1).xlsx'
out_path = r'c:\Users\TINKERING LAB\vidya-web\vidyastem\data\master_curriculum.json'

print(f"Loading workbook: {excel_path}...")
wb = openpyxl.load_workbook(excel_path, data_only=True)

data = {
    "title": "VIDYA NGO · STEM, Tinkering & Fab Lab Master Curriculum",
    "subtitle": "Grade 1 to M.Tech · 10 Chapters · 10 Progressive Levels · 1,200+ Active Sessions · 5 Tiered Lab Types",
    "howItWorks": [],
    "labTypes": [],
    "labCapacityMatrix": [],
    "labColorRules": [],
    "chapterMap": [],
    "chapters": []
}

# 1. Parse 'How This Plan Works'
sheet_how = wb['How This Plan Works']
for r in range(2, sheet_how.max_row + 1):
    c1 = sheet_how.cell(r, 1).value
    c2 = sheet_how.cell(r, 2).value
    if c1 or c2:
        data["howItWorks"].append({
            "topic": str(c1).strip() if c1 else "",
            "details": str(c2).strip() if c2 else ""
        })

# 2. Parse 'Lab Types'
sheet_labs = wb['Lab Types']
# Rows 4 to 8 are the 5 Lab Types
for r in range(4, 9):
    t_type = sheet_labs.cell(r, 1).value
    t_name = sheet_labs.cell(r, 2).value
    if t_type and t_name:
        min_val = sheet_labs.cell(r, 7).value
        data["labTypes"].append({
            "type": str(t_type).strip(),
            "name": str(t_name).strip(),
            "equipment": str(sheet_labs.cell(r, 3).value or "").strip(),
            "places": str(sheet_labs.cell(r, 4).value or "").strip(),
            "whatItCanRun": str(sheet_labs.cell(r, 5).value or "").strip(),
            "upgradePath": str(sheet_labs.cell(r, 6).value or "").strip(),
            "minTypeNo": int(float(min_val)) if min_val is not None else (r - 3)
        })

# Rows 12 to 16 are capacity by lab type
for r in range(12, 17):
    ch_label = sheet_labs.cell(r, 1).value
    if ch_label:
        data["labCapacityMatrix"].append({
            "chapter": str(ch_label).strip(),
            "totalSessions": int(sheet_labs.cell(r, 2).value or 0),
            "typeA": int(sheet_labs.cell(r, 3).value or 0),
            "typeB": int(sheet_labs.cell(r, 4).value or 0),
            "typeC": int(sheet_labs.cell(r, 5).value or 0),
            "typeD": int(sheet_labs.cell(r, 6).value or 0),
            "typeE": int(sheet_labs.cell(r, 7).value or 0)
        })

# Rows 19 to 21 are color rules
for r in range(19, 22):
    rule_txt = sheet_labs.cell(r, 1).value
    if rule_txt:
        data["labColorRules"].append(str(rule_txt).strip())

# 3. Parse 'Chapter Map'
sheet_map = wb['Chapter Map']
headers_map = [sheet_map.cell(3, c).value for c in range(1, 12)]
for r in range(4, sheet_map.max_row + 1):
    c_name = sheet_map.cell(r, 1).value
    if c_name:
        row_dict = {"chapter": str(c_name).strip(), "levels": {}, "total": 0}
        for col_idx in range(2, 12):
            h = headers_map[col_idx - 1]
            if h:
                lvl_key = h.replace('\n', ' · ')
                val = sheet_map.cell(r, col_idx).value
                row_dict["levels"][lvl_key] = int(val) if isinstance(val, (int, float)) else str(val or 0)
        tot_val = sheet_map.cell(r, 12).value
        row_dict["total"] = int(tot_val) if isinstance(tot_val, (int, float)) else 0
        data["chapterMap"].append(row_dict)

# Chapter metadata configuration
chapter_meta = [
    {"id": "ch1", "sheet": "Ch1 STEM Foundations", "name": "Ch 1 · STEM Foundations & Tinkering", "icon": "🔬", "color": "#00FF88", "desc": "Hands-on science, maths-in-making, design thinking, and workshop habits that every other chapter builds on."},
    {"id": "ch2", "sheet": "Ch2 Electronics", "name": "Ch 2 · Electronics & Embedded Systems", "icon": "⚡", "color": "#00D4FF", "desc": "From simple circuits and paper electronics to Arduino C++, sensors, actuators, and hardware debugging."},
    {"id": "ch3", "sheet": "Ch3 IoT", "name": "Ch 3 · IoT & Smart Systems", "icon": "🌐", "color": "#9B6BFF", "desc": "Connecting microcontrollers to the internet: ESP32, Wi-Fi, MQTT, cloud dashboards, and edge computing."},
    {"id": "ch4", "sheet": "Ch4 Robotics", "name": "Ch 4 · Robotics & Automation", "icon": "🤖", "color": "#FF6B35", "desc": "Mechanical locomotion, kinematics, motor drivers, line followers, obstacle avoidance, and robotic arms."},
    {"id": "ch5", "sheet": "Ch5 AI-ML-Vision (Soon)", "name": "Ch 5 · AI, ML & Computer Vision", "icon": "🧠", "color": "#FFD600", "desc": "Teachable machines, computer vision with OpenCV, edge AI models, and real-time sensory perception."},
    {"id": "ch6", "sheet": "Ch6 Fab and CAD (Soon)", "name": "Ch 6 · Digital Fabrication & CAD", "icon": "🖨️", "color": "#00D4FF", "desc": "3D modeling in Tinkercad/Fusion 360, 3D printing slicing, laser cutting, and digital subtractive CNC."},
    {"id": "ch7", "sheet": "Ch7 PCB Design (Soon)", "name": "Ch 7 · PCB Design & Fabrication", "icon": "🔌", "color": "#00FF88", "desc": "From paper circuits and perfboards to multi-layer KiCad schematic capture, PCB layout, and SMD soldering."},
    {"id": "ch8", "sheet": "Ch8 Drones UAV (Soon)", "name": "Ch 8 · Drones & UAV", "icon": "🚁", "color": "#FF6B35", "desc": "Flight physics, aerodynamics, simulator training, flight controllers, quadcopter assembly, and flight safety."},
    {"id": "ch9", "sheet": "Ch9 EV and Clean Energy (Soon)", "name": "Ch 9 · EV & Clean Energy", "icon": "🔋", "color": "#FFD600", "desc": "Solar PV arrays, battery chemistry, BMS safety, electric vehicle drivetrains, and clean microgrids."},
    {"id": "ch10", "sheet": "Ch10 Product Design (Soon)", "name": "Ch 10 · Product Design & Entrepreneurship", "icon": "💼", "color": "#9B6BFF", "desc": "Design thinking, rapid prototyping, manufacturing unit economics, BOM costing, packaging, and pitching."}
]

for cm in chapter_meta:
    sheet_name = cm["sheet"]
    if sheet_name not in wb.sheetnames:
        continue
    sheet = wb[sheet_name]
    ch_obj = {
        "id": cm["id"],
        "name": cm["name"],
        "icon": cm["icon"],
        "color": cm["color"],
        "desc": cm["desc"],
        "status": "active" if cm["id"] in ["ch1", "ch2", "ch3", "ch4"] else "roadmap",
        "levels": []
    }
    
    # Check if this is an active chapter (Ch1-Ch4) or a roadmap sheet (Ch5-Ch10)
    if cm["id"] in ["ch1", "ch2", "ch3", "ch4"]:
        current_level = None
        for r in range(7, sheet.max_row + 1):
            val_a = sheet.cell(r, 1).value
            # Check for level header row e.g. ▌ LEVEL 1 — Explore & Play ...
            if val_a and ("LEVEL" in str(val_a).upper() or "▌" in str(val_a)) and not isinstance(sheet.cell(r, 2).value, (int, float)):
                header_str = str(val_a).strip()
                current_level = {
                    "levelTitle": header_str,
                    "levelNum": len(ch_obj["levels"]) + 1,
                    "sessions": []
                }
                ch_obj["levels"].append(current_level)
                continue
            
            # Read session row
            sess_num = sheet.cell(r, 2).value
            sess_title = sheet.cell(r, 4).value
            if sess_num is not None and sess_title:
                min_lab = sheet.cell(r, 8).value
                sess_obj = {
                    "level": str(val_a).strip() if val_a else f"Level {len(ch_obj['levels'])}",
                    "sessionNum": int(float(sess_num)) if sess_num is not None else 0,
                    "module": str(sheet.cell(r, 3).value or "").strip(),
                    "title": str(sess_title).strip(),
                    "stage": str(sheet.cell(r, 5).value or "").strip(),
                    "howItHappens": str(sheet.cell(r, 6).value or "").strip(),
                    "tools": str(sheet.cell(r, 7).value or "").strip(),
                    "minLabType": int(float(min_lab)) if min_lab is not None and str(min_lab).replace('.','',1).isdigit() else 1,
                    "typeA": str(sheet.cell(r, 9).value or "").strip(),
                    "typeB": str(sheet.cell(r, 10).value or "").strip(),
                    "typeC": str(sheet.cell(r, 11).value or "").strip(),
                    "typeD": str(sheet.cell(r, 12).value or "").strip(),
                    "typeE": str(sheet.cell(r, 13).value or "").strip(),
                    "whyLabType": str(sheet.cell(r, 14).value or "").strip(),
                    "lowCostAdaptation": str(sheet.cell(r, 15).value or "").strip(),
                    "duration": str(sheet.cell(r, 16).value or "45 min").strip(),
                    "video": str(sheet.cell(r, 17).value or "").strip()
                }
                if current_level is None:
                    current_level = {
                        "levelTitle": f"Level {sess_obj['level']}",
                        "levelNum": 1,
                        "sessions": []
                    }
                    ch_obj["levels"].append(current_level)
                current_level["sessions"].append(sess_obj)
    else:
        # Roadmap sheet (Ch 5 - Ch 10)
        # Headers at Row 5: Level, Grade band, Age, Planned focus (and lab type needed), Sessions, Status
        for r in range(6, sheet.max_row + 1):
            lvl_name = sheet.cell(r, 1).value
            if lvl_name:
                sess_cnt = sheet.cell(r, 5).value
                ch_obj["levels"].append({
                    "level": str(lvl_name).strip(),
                    "gradeBand": str(sheet.cell(r, 2).value or "").strip(),
                    "age": str(sheet.cell(r, 3).value or "").strip(),
                    "focus": str(sheet.cell(r, 4).value or "").strip(),
                    "sessionCount": int(float(sess_cnt)) if sess_cnt is not None else 30,
                    "status": str(sheet.cell(r, 6).value or "Planned").strip()
                })

    data["chapters"].append(ch_obj)

print(f"Writing parsed JSON to {out_path}...")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

# Print summary
active_sess_count = sum(sum(len(lvl.get("sessions", [])) for lvl in ch["levels"]) for ch in data["chapters"])
print(f"Done! Successfully generated {out_path}")
print(f"Total Chapters: {len(data['chapters'])}")
print(f"Active Detailed Sessions parsed: {active_sess_count}")
print(f"Lab Types: {len(data['labTypes'])}")
print(f"Lab Capacity Matrix rows: {len(data['labCapacityMatrix'])}")
