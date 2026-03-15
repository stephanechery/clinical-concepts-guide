import { useState, useEffect } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  bg:"#080c14", card:"rgba(160,200,220,0.04)", border:"rgba(160,200,220,0.08)",
  borderS:"rgba(160,200,220,0.18)", cream:"#E8EEF0",
  teal:"#5BA3B0", gold:"#C9A84C", sage:"#7AAF8A", coral:"#C47A6A",
  slate:"#7A9CC4", lavender:"#9B8FC0", warn:"#D97070", scope:"#C9A84C",
  muted:"rgba(232,238,240,0.52)", faint:"rgba(232,238,240,0.28)",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────

const careFlowStages = [
  { id:"early", label:"Early Labor", icon:"🌅", color:C.sage, weeks:"0–6cm",
    concepts:["Latent vs active labor distinction","GBS (Group B Strep) status and IV antibiotics","Admission criteria — when is 'early enough'","IV placement and fluid administration","Intermittent vs continuous fetal monitoring"],
    terms:["Latent phase","Bishop score","GBS+","Triage"],
    hearing:"'You're only 4cm — we may send you home.' / 'Your GBS came back positive so we'll start IV penicillin.' / 'Baby's heart rate looks great on the monitor.'",
    doula:"Help client understand triage decisions without pressure. Remind them they can ask what criteria will determine admission. Support comfort at home if sent back. If admitted, introduce yourself to nursing staff warmly.",
    ask:["What criteria will determine when I'm admitted?","What does my GBS status mean for my labor plan?","Can I move around while being monitored?"] },
  { id:"active", label:"Active Labor", icon:"🌊", color:C.teal, weeks:"6–10cm",
    concepts:["Fetal heart rate monitoring — patterns and responses","Labor progress expectations (dilation, effacement, station)","Pitocin augmentation decisions","Pain management options and timing","Amniotomy (AROM) considerations"],
    terms:["Active phase","Augmentation","AROM","Station","Effacement","Variability"],
    hearing:"'We're going to increase your Pitocin.' / 'The strip is showing some variable decelerations.' / 'Would you like your epidural now?' / 'We need to break your water to help things move.'",
    doula:"This is your most active support window. Help client stay grounded during clinical updates. If the strip becomes a topic, support calm breathing and help client form questions. Never interpret the strip — stay in your lane and hold space.",
    ask:["What are you seeing on the monitor right now?","Why is Pitocin being adjusted at this point?","What happens if we wait 30 more minutes?"] },
  { id:"transition", label:"Transition & Pushing", icon:"⚡", color:C.coral, weeks:"8–10cm + pushing",
    concepts:["Transition intensity — normal but extreme","Pushing techniques: directed vs laboring down","Fetal descent monitoring","Assisted birth considerations (vacuum, forceps)","Episiotomy decisions"],
    terms:["Transition","Station +2/+3","Perineal support","Crowning","Operative vaginal birth"],
    hearing:"'Your baby is at +2 station — almost there.' / 'We'd like to try vacuum assistance.' / 'Your pushing is effective — keep going.' / 'We may need to do an episiotomy.'",
    doula:"Transition is the most intense and most brief phase. Your physical and emotional presence is maximum value here. Help client remember their capability. If vacuum or forceps is mentioned, support a pause to ask questions if time allows.",
    ask:["Why is vacuum assistance being recommended now?","What happens if we push for another 20 minutes first?","Is an episiotomy necessary or a preference?"] },
  { id:"birth", label:"Birth & Golden Hour", icon:"✨", color:C.gold, weeks:"Delivery + 0–2 hrs",
    concepts:["Third stage: placenta delivery","Oxytocin administration after birth","Perineal assessment and repair","Newborn APGAR scores","Delayed cord clamping","Skin-to-skin initiation and newborn assessments"],
    terms:["Third stage","Active management","APGAR","Delayed cord clamping","Perineal laceration grades"],
    hearing:"'APGAR is 8 and 9 — baby looks great.' / 'We're going to repair a second-degree tear.' / 'Pitocin is going into her IV now.' / 'Do you want to delay cord clamping?'",
    doula:"Protect the golden hour. Advocate for baby to stay on chest during non-urgent assessments. Explain APGAR in plain language if client is anxious. Support first latch if breastfeeding is intended. Stay aware — this is when postpartum hemorrhage can begin.",
    ask:["Can newborn assessments happen on my chest?","What does the APGAR score mean in practical terms?","How long can we delay cord clamping?"] },
  { id:"recovery", label:"Immediate Recovery", icon:"🌿", color:C.lavender, weeks:"Hours 1–12",
    concepts:["Uterine firmness monitoring (fundal checks)","Lochia assessment","Blood pressure monitoring","Perineal ice and comfort care","First feeding and feeding support","Pain management initiation"],
    terms:["Fundal massage","Lochia rubra","Postpartum hemorrhage (PPH)","Involution","Afterpains"],
    hearing:"'I'm going to check your fundus.' / 'Her bleeding is heavier than I'd like.' / 'Blood pressure is elevated — we're going to watch it.' / 'Let's get baby to breast.'",
    doula:"Watch for signs the client is overwhelmed or in pain that isn't being addressed. Advocate for her voice if she seems too exhausted to self-report. Help with first feeding positioning. If bleeding or BP comments are made, support the client in asking direct follow-up questions.",
    ask:["What is her bleeding level telling you?","What blood pressure number would concern you?","What are the next steps if this doesn't improve?"] },
  { id:"postpartum", label:"Postpartum Follow-up", icon:"🌱", color:C.sage, weeks:"Days to Weeks",
    concepts:["Postpartum lab draws (CBC, blood pressure trends)","Wound care — perineal and cesarean incision","Breastfeeding support and supply establishment","Postpartum mood screening","Follow-up appointment preparation","Warning signs education"],
    terms:["CBC","Hemoglobin","Hematocrit","Endometritis","Preeclampsia (late)","EPDS"],
    hearing:"'Her hemoglobin is low — we may discuss iron supplementation.' / 'The incision looks good.' / 'We'll do your EPDS at the 6-week visit.' / 'Call us if you have a fever above 100.4.'",
    doula:"Ensure the client leaves with written warning signs — not just verbal instructions at discharge. Help prepare for the 6-week visit: what to report, what to ask. Check in by phone at 48–72 hours post-discharge. Watch for late preeclampsia signs in Weeks 1–6.",
    ask:["What are the three symptoms that should bring me to the ER?","When will my lab results be available and who reviews them?","What does my follow-up schedule look like?"] },
];

const stripPatterns = [
  { id:"baseline", label:"Baseline FHR", icon:"📊", color:C.teal,
    normal:"110–160 beats per minute (bpm)",
    simple:"The baby's resting heart rate between contractions. Like your own resting heart rate — it gives providers a baseline to compare everything else against.",
    concern:"Baseline above 160 bpm (tachycardia) or below 110 bpm (bradycardia) may prompt evaluation.",
    whatask:["What is baby's current baseline compared to earlier?","Has the baseline shifted, and what might that indicate?","Is this a change you're watching, or is it within your expected range?"],
    doula:"You may hear: 'Baby's baseline is a little high.' Your role: help the client stay calm, breathe, and formulate a question if needed. Do not guess what it means." },
  { id:"variability", label:"Variability", icon:"〰️", color:C.sage,
    normal:"Moderate variability: 6–25 bpm fluctuation",
    simple:"The natural beat-to-beat variation in baby's heart rate. Think of it like how your heart rate varies slightly even at rest. Good variability generally indicates baby is well-oxygenated and neurologically responsive.",
    concern:"Minimal or absent variability can prompt closer watching or intervention. May be caused by sleep cycle, medications, or oxygen concerns.",
    whatask:["Is the variability you're seeing within normal range?","Could this be related to any medication I've received?","What would you want to see change before you'd be concerned?"],
    doula:"Variability language is frequently used — 'good variability' is reassuring. If 'minimal variability' comes up, help client ask calmly rather than panic." },
  { id:"accels", label:"Accelerations", icon:"📈", color:C.gold,
    normal:"FHR rise of ≥15 bpm for ≥15 seconds (after 32 weeks)",
    simple:"Brief speed-ups in baby's heart rate — often in response to movement. Accelerations are a very reassuring sign that baby is neurologically active and well-oxygenated.",
    concern:"Absence of accelerations is noted but not automatically concerning — baby may be in a sleep cycle.",
    whatask:["Are you seeing accelerations?","If you're not seeing them, is that concerning right now or expected?"],
    doula:"'Good accels' = reassuring phrase. If you hear it, you can quietly relay to client: 'That's a good sign — it means baby is responding well.'" },
  { id:"decels", label:"Decelerations", icon:"📉", color:C.coral,
    normal:"Early decels (mirror contractions) are normal. Late and variable decels warrant closer evaluation.",
    simple:"Brief dips in baby's heart rate. Timing and shape determine how concerning they are. Early decels (during contraction peak) are a normal reflex. Late decels (after contraction) or variable decels (irregular) may indicate reduced oxygen flow or cord compression.",
    concern:"Recurrent late or variable decelerations prompt provider evaluation and possible intervention.",
    whatask:["What type of deceleration is this — early, late, or variable?","Is this a pattern you've been watching, or is it new?","What are the next steps based on what you're seeing?","Is there a position change or intervention that might help?"],
    doula:"This is when clients become most frightened. Your job is not to interpret — it is to stay calm, breathe with them, and help them ask the question they need answered." },
  { id:"contractions", label:"Contraction Pattern", icon:"🌊", color:C.slate,
    normal:"Contractions every 2–5 minutes, lasting 60–90 seconds, with adequate rest between",
    simple:"The monitor also tracks contraction frequency, duration, and uterine resting tone. Tachysystole means too many contractions too close together — a concern especially with Pitocin.",
    concern:"Tachysystole (>5 contractions in 10 minutes) can reduce oxygen to baby between contractions.",
    whatask:["Are my contractions spaced appropriately?","Is the Pitocin dose being adjusted based on what you're seeing?","What is the uterine resting tone between contractions?"],
    doula:"If Pitocin is running and contractions intensify dramatically, help client ask whether the dose is appropriate for what the strip is showing." },
];

const interventions = [
  { id:"pitocin", label:"Pitocin", sub:"Induction / Augmentation", icon:"💉", color:C.teal,
    what:"Synthetic oxytocin administered via IV to start or strengthen contractions. Used for induction (starting labor) or augmentation (speeding up slow progress).",
    why:["Labor not progressing adequately","Post-dates pregnancy (41–42 weeks)","Medical indication requiring delivery","Membrane rupture without contractions beginning"],
    feels:"Contractions may feel more intense and more frequent than unmedicated contractions. Less gradual build-up.",
    questions:["Why is Pitocin being recommended at this point?","What is the starting dose and how will it be adjusted?","What are the signs that it's working? That it's too much?","What are the alternatives to Pitocin right now?"],
    doula:"Continue all comfort support — positioning, breathing, counterpressure. Pitocin does not change your role. If client feels overwhelmed by contraction intensity, help name it to the nurse.",
    scope:"You do not adjust, suggest adjusting, or comment on Pitocin dosing directly. You help the client ask the clinical team." },
  { id:"arom", label:"Amniotomy", sub:"Breaking the Water (AROM)", icon:"💧", color:C.sage,
    what:"Artificial rupture of membranes using a small plastic hook (amnihook). Releases amniotic fluid to potentially accelerate labor.",
    why:["Augment slow labor progress","Allow internal monitoring placement","Assess amniotic fluid color (meconium)"],
    feels:"A warm gush of fluid. Usually not painful, though the hook insertion involves a vaginal exam.",
    questions:["Why is amniotomy being recommended now?","What does the fluid color tell you?","What happens to my mobility and monitoring after this?","What if labor doesn't accelerate — what are the next steps?"],
    doula:"After AROM, mobility may be more limited due to monitoring and fluid. Help client adjust comfort strategies. Note time of rupture — prolonged rupture (>18 hrs) is tracked for infection risk.",
    scope:"Do not comment on whether amniotomy is advisable. Help client understand what they're consenting to." },
  { id:"epidural", label:"Epidural", sub:"Regional Anesthesia", icon:"🩺", color:C.lavender,
    what:"Regional anesthetic delivered via a catheter placed in the epidural space of the lower back. Provides continuous pain relief from the waist down.",
    why:["Client requests pain relief","Facilitates rest in prolonged labor","May be recommended prior to cesarean"],
    feels:"Pressure during placement (must stay still during a contraction). Numbness, heaviness, or tingling in legs. BP may drop temporarily — treated with IV fluids or medication.",
    questions:["How long does placement take and what do I need to do during it?","What mobility will I have afterward?","Can the dose be adjusted if I want to feel more or less?","What are the potential side effects to watch for?"],
    doula:"Your role during epidural placement is critical — hold the client still through contractions, talk them through it, remind them to breathe. After placement: help with positioning, leg repositioning, peanut ball use.",
    scope:"Do not advise for or against the epidural. Do not comment on timing. Once requested, support it fully." },
  { id:"vacuum", label:"Vacuum Assistance", sub:"Operative Vaginal Birth", icon:"🔵", color:C.gold,
    what:"A soft or rigid cup attached to baby's head via suction, used to assist maternal pushing efforts during the second stage.",
    why:["Prolonged second stage not progressing","Non-reassuring fetal status requiring faster delivery","Maternal exhaustion"],
    feels:"Client continues pushing — vacuum assists during pushes. May feel increased pressure.",
    questions:["Why is vacuum assistance being recommended now?","How many attempts will be made before other options are considered?","What are the potential risks for baby and for me?","Is there time to push for longer before this is needed?"],
    doula:"This is a fast-moving moment. Help client focus on pushing effectively. If they seem overwhelmed, one calm sentence: 'You're doing this — push with everything you have.'",
    scope:"You do not assess readiness for vacuum. You support the client through the procedure emotionally and physically." },
  { id:"forceps", label:"Forceps", sub:"Operative Vaginal Birth", icon:"🔧", color:C.coral,
    what:"Two curved metal instruments placed around baby's head to assist rotation and delivery during pushing.",
    why:["Baby in suboptimal position (e.g., persistent occiput posterior)","Prolonged second stage","Non-reassuring fetal status"],
    feels:"Significant perineal pressure. Episiotomy is frequently performed alongside forceps use.",
    questions:["Why are forceps recommended over vacuum or other options?","What are the risks for baby and for me specifically?","Is there a position change or time that could avoid this?","Who in your team has the most experience with this?"],
    doula:"Forceps use is often frightening. Stay close, maintain eye contact with client, speak in calm low tones. After delivery, watch for client's emotional response — forceps births often need extra debrief support.",
    scope:"Do not weigh in on forceps vs vacuum vs cesarean. That is a clinical decision. Hold the space." },
  { id:"cesarean", label:"Cesarean Birth", sub:"Abdominal Surgical Delivery", icon:"🏥", color:C.slate,
    what:"Surgical delivery of baby through incisions in the abdomen and uterus. May be planned (scheduled) or unplanned (urgent/emergent).",
    why:["Non-reassuring fetal status","Failure to progress","Placenta previa or other placental concerns","Repeat cesarean","Malpresentation (breech, transverse)"],
    feels:"Pressure, tugging, and pulling sensations (not pain with adequate anesthesia). OR environment is cold, bright, and busy. Arms may be strapped to boards.",
    questions:["Is this urgent or is there time to discuss?","What type of incision will be made?","Can my doula and/or partner be present?","Can we have a family-centered cesarean with immediate skin-to-skin?","What does recovery look like in the first 24–48 hours?"],
    doula:"If present in the OR: stay near the client's head. Narrate what you can observe. Keep physical contact if allowed. In recovery: help with first feeding, positioning, and orienting client to what's happening. If not allowed in OR: prepare the client pre-surgery and be there immediately in recovery.",
    scope:"You do not assess indication for cesarean. You support the transition with presence, calm, and communication." },
];

const csPhases = [
  { id:"preop", label:"Pre-Op", icon:"📋", color:C.slate,
    physical:["IV placement and fluid bolus","Foley catheter insertion","Spinal or epidural placement","Surgical prep (abdomen cleaned and draped)","Arm boards placed; BP cuff and pulse ox attached"],
    emotional:["Fear of the unknown OR environment","Grief if this was unplanned","Feeling out of control","Gratitude mixed with anxiety","Partner/doula separation anxiety"],
    doula:["Explain each step before it happens if client is anxious","Maintain physical contact as long as permitted","Remind client of what they CAN control: their breathing, their questions, their presence","Practice slow breathing together","Clarify what partner/doula access will look like inside OR"],
    script:"'The next thing they're going to do is place the spinal — it's the most important part and it goes fast. I want you to round your back like a Halloween cat and breathe slowly. I'll be right here.'" },
  { id:"intraop", label:"In the OR", icon:"🏥", color:C.coral,
    physical:["Drape positioned at chest level","Sensation of pressure, pulling, tugging — not pain","Baby delivered within minutes of incision","Cord clamped, baby briefly shown or placed on chest if requested","Placenta delivered and uterus closed — 30–45 min total"],
    emotional:["Dissociation is common","Shaking and trembling (normal — adrenaline)","Overwhelming emotion at first sight/sound of baby","Feeling removed from birth experience","Processing may happen days or weeks later"],
    doula:["Stay near the client's head — this is your entire territory","Narrate what you observe: 'They're working behind the drape — you'll hear baby very soon'","If client is shaking, name it: 'Your body is shaking — that's completely normal, it's adrenaline'","Hold their hand or shoulder if permitted","If baby is shown: 'There's your baby — look at them'"],
    script:"'You're doing beautifully. Everything behind that drape is going exactly as planned. I want you to take a breath with me... In... and out. You are going to meet your baby in just a few minutes.'" },
  { id:"recovery", label:"Recovery Room", icon:"🌿", color:C.sage,
    physical:["Incision covered and monitored","Catheter remains in for 12–24 hours","IV fluids and pain medication management","Fundal checks (gentle with cesarean)","First feeding opportunity — positioning support critical","Feeling returning gradually to legs"],
    emotional:["Exhaustion and relief mixed","Processing 'what just happened'","Eager to connect with baby but physically restricted","Pain beginning as anesthesia wears off","Feeling of disorientation — 'is this real?'"],
    doula:["Help with first skin-to-skin and feeding position (side-lying or football hold)","Assist with repositioning — client cannot easily move lower body","Ensure pain management needs are communicated to nursing staff","Orient client to what's happening: 'You're in recovery — you did it. Baby is right here.'","Watch for signs of distress that client isn't reporting"],
    script:"'You're in the recovery room now. Baby is here and doing well. Your legs will start coming back in the next hour. Let's get you positioned so you can feed — I'll support your arm right here.'" },
  { id:"firstdays", label:"Days 1–3", icon:"🌸", color:C.lavender,
    physical:["Catheter removal — first walk a major milestone","Gas pain from surgery — common and uncomfortable","Incision care: keep dry, watch for redness or opening","Pain management — timing medications with activity","Stool softeners and bowel movement timing","Returning to eating: clear liquids → full diet"],
    emotional:["Birth processing beginning (may feel sudden)","Physical limitation affecting bonding confidence","Comparing experience to vaginal birth","Sense of loss or disappointment if unplanned","Identity adjustment — 'I had a cesarean'"],
    doula:["Help normalize cesarean recovery timeline — this is major surgery","Support breastfeeding in positions that protect incision (football hold, side-lying)","Encourage gentle movement but not overexertion","Help client identify and express pain clearly to nursing staff","Gently open space for birth story if client initiates"],
    script:"'Your body just went through major surgery AND gave birth. Both things are true. The healing takes time and that is not weakness — that is medicine.'" },
];

const labValues = [
  { id:"hgb", label:"Hemoglobin & Hematocrit", abbr:"Hgb / Hct", color:C.coral,
    normal:"Hgb: 11–16 g/dL postpartum | Hct: 33–47%",
    simple:"Hemoglobin carries oxygen in red blood cells. Hematocrit is the percentage of blood made up of red cells. Both drop with blood loss during and after birth.",
    concern:"Hgb below 10 g/dL may indicate anemia from blood loss. Below 8 may require intervention (iron IV, transfusion). Symptoms: dizziness, fatigue beyond normal, shortness of breath, heart racing.",
    doula:"If client seems disproportionately exhausted or dizzy, encourage her to report these symptoms and ask whether her CBC has been reviewed. Do not interpret values — support the conversation.",
    whento:"Client reports dizziness on standing, unusual shortness of breath, heart palpitations, or fatigue that feels different from normal new-parent tiredness." },
  { id:"bp", label:"Blood Pressure", abbr:"BP", color:C.teal,
    normal:"Normal: below 120/80. Elevated: 120–129/<80. Hypertension: ≥140/90.",
    simple:"Blood pressure measures the force of blood against artery walls. Postpartum hypertension and late preeclampsia can develop or worsen in the days and weeks AFTER birth — not just before.",
    concern:"BP ≥140/90 postpartum warrants evaluation. Severe range: ≥160/110 is a hypertensive emergency. Can occur up to 6 weeks postpartum.",
    doula:"Know that preeclampsia can develop AFTER birth. If client reports persistent headache, visual changes, upper right abdominal pain, or swelling worsening after Day 3 — encourage urgent evaluation today, not at next scheduled visit.",
    whento:"Severe headache unrelieved by Tylenol, visual disturbances (spots, blurring), pain in upper right abdomen, sudden significant swelling in face or hands." },
  { id:"infection", label:"Signs of Infection", abbr:"Temp / WBC", color:C.warn,
    normal:"Normal temp: below 38°C / 100.4°F. WBC postpartum slightly elevated (normal response).",
    simple:"Fever after birth can indicate uterine infection (endometritis), wound infection, mastitis, or urinary tract infection. The body's white blood cell count rises naturally after birth — so WBC alone isn't diagnostic.",
    concern:"Fever above 38°C (100.4°F) on any two of the first 10 days (excluding Day 1) is clinically significant. Accompanied by uterine tenderness, foul discharge, wound heat/redness, or breast hardness.",
    doula:"Temperature is the clearest warning sign families can monitor at home. Ensure every client leaves the hospital knowing: fever above 100.4°F = call your provider today. Not tomorrow.",
    whento:"Fever, foul-smelling discharge, wound redness/pus, hard hot area of breast, painful urination, increasing pelvic pain." },
  { id:"pph", label:"Postpartum Hemorrhage", abbr:"PPH", color:C.coral,
    normal:"Expected blood loss: <500mL vaginal birth, <1000mL cesarean.",
    simple:"Postpartum hemorrhage is blood loss that exceeds expected amounts. It can happen in the first hours or up to 12 weeks after birth. It is the leading cause of maternal mortality worldwide.",
    concern:"Soaking more than 1 pad per hour, passing clots larger than a golf ball, feeling faint or heart racing, skin becoming pale or clammy.",
    doula:"In the hospital: alert nursing staff immediately — do not wait. At home: call 911 or have client driven to ED immediately. This is a medical emergency. Know that PPH can be delayed — it can happen at home, not just in the delivery room.",
    whento:"IMMEDIATELY: soaking through a pad in under an hour, large clots, faintness, racing heart, pale/clammy skin, feeling 'something is wrong.'" },
  { id:"glucose", label:"Blood Sugar (Gestational Diabetes)", abbr:"BG / A1C", color:C.gold,
    normal:"Fasting BG: <95 mg/dL. Postpartum glucose typically normalizes quickly in most GDM cases.",
    simple:"Women who had gestational diabetes during pregnancy need postpartum glucose testing. Most return to normal, but GDM significantly increases lifetime risk of Type 2 diabetes.",
    concern:"Elevated glucose at 6–12 week postpartum GTT may indicate persistent impaired glucose metabolism. Requires follow-up with primary care.",
    doula:"Remind clients who had GDM that the postpartum glucose screening is important — not just a formality. Ensure it's on the list of things to discuss at the 6-week visit.",
    whento:"Remind client to ask their provider about postpartum glucose testing schedule at the 6-week visit if they had GDM." },
];

const glossary = [
  { term:"Tachysystole", plain:"Too many contractions too close together", context:"Heard during Pitocin administration", matters:"More than 5 contractions in 10 minutes can reduce oxygen to baby between contractions — may prompt Pitocin dose reduction or position change", doula:"Help client ask: 'Is the Pitocin being adjusted based on the contraction pattern?'" },
  { term:"Meconium", plain:"Baby's first bowel movement, passed into the amniotic fluid before birth", context:"Noted when membranes rupture", matters:"Thick meconium may indicate fetal stress. NICU team may be present at delivery to assess baby's breathing.", doula:"Prepare client: 'The team may want extra support present at birth — this is standard protocol, not a crisis.'" },
  { term:"Non-Reassuring Fetal Status", plain:"The monitor is showing patterns that concern the care team about baby's oxygen levels", context:"Heard during labor when strip patterns change", matters:"This phrase often precedes recommendations for intervention — position change, oxygen, Pitocin reduction, or cesarean.", doula:"Help client ask: 'What specifically is non-reassuring? What are the options and how urgent is this?'" },
  { term:"Rupture of Membranes", plain:"The amniotic sac ('water') has broken — either naturally (SROM) or artificially (AROM)", context:"Can happen at any point in labor", matters:"Time of rupture is tracked. After 18 hours, infection risk increases. Color and amount of fluid are noted.", doula:"Note the time if you're present. Remind client to report if fluid is green, brown, or foul-smelling." },
  { term:"Effacement", plain:"How thin and soft the cervix is becoming — measured in percentages (0–100%)", context:"Cervical exam language", matters:"100% effaced = fully thinned. Often precedes or happens alongside dilation. '90% effaced, 5cm' = good progress.", doula:"Translate for client: '90% effaced means the cervix is almost fully thinned out — that's great progress.'" },
  { term:"Station", plain:"How far down in the pelvis baby's head has descended — measured from -3 to +3", context:"Cervical and labor progress exams", matters:"0 station = baby's head at the 'ischial spines' (mid-pelvis). +3 = crowning. Negative numbers = baby still descending.", doula:"Help client visualize: 'At +2 station, baby's head is almost all the way through — you're very close.'" },
  { term:"Postpartum Hemorrhage", plain:"Blood loss after birth that exceeds what is expected and becomes a medical concern", context:"Immediate postpartum and up to 12 weeks after birth", matters:"The most preventable cause of maternal death. Signs: soaking pads rapidly, large clots, dizziness, rapid heart rate.", doula:"Know this can happen at home. If client reports heavy bleeding post-discharge: urgent evaluation today, not tomorrow." },
  { term:"Preeclampsia", plain:"A pregnancy-related condition involving high blood pressure and signs of organ involvement", context:"Can develop during pregnancy OR up to 6 weeks postpartum", matters:"Postpartum preeclampsia is frequently missed because it develops after hospital discharge. Symptoms: severe headache, visual changes, upper right abdominal pain, sudden swelling.", doula:"Ensure every client knows: high BP symptoms after birth = call provider today. This is not anxiety — this requires evaluation." },
  { term:"Fundus", plain:"The top part of the uterus — nurses check its firmness and position after birth", context:"Postpartum nursing assessments", matters:"A soft or 'boggy' fundus may indicate uterine atony — a cause of hemorrhage. Fundal massage helps stimulate contraction.", doula:"Warn client that fundal checks can be uncomfortable. She can ask for gentle technique and adequate pain management first." },
  { term:"Lochia", plain:"Postpartum vaginal discharge — the uterus shedding pregnancy tissue and healing", context:"Postpartum recovery", matters:"Changes from red (rubra) to pink (serosa) to white/yellow (alba) over 4–6 weeks. Sudden return of bright red after it lightened warrants a call to the provider.", doula:"Ensure client knows the progression and what changes to report. Provide written reference at discharge if possible." },
  { term:"Endometritis", plain:"Infection of the uterine lining after birth", context:"Postpartum fever workup", matters:"Common after prolonged labor, multiple exams, cesarean birth. Signs: fever, uterine tenderness, foul discharge. Treated with antibiotics.", doula:"If client has increasing pelvic pain, fever, and foul discharge after hospital discharge: encourage same-day provider contact." },
  { term:"Discharge Criteria", plain:"The clinical benchmarks a patient must meet before the hospital can release them", context:"Discharge planning conversations", matters:"Knowing what criteria exist empowers clients to ask when they'll be met — and to request additional time if they don't feel ready.", doula:"Help client know: 'You have the right to ask what criteria remain before discharge and what happens if you request to stay longer.'" },
  { term:"Dilation", plain:"How open the cervix is — measured in centimeters from 0 to 10", context:"Cervical exams throughout labor", matters:"10cm = fully dilated and ready to push. Progress is not always linear — plateaus are common and normal.", doula:"Normalize non-linear progress: 'It's common to stay at one number for a while and then move quickly. One number doesn't predict the next.'" },
  { term:"APGAR Score", plain:"A quick assessment of a newborn's health at 1 and 5 minutes after birth — scored 0–10", context:"Immediately after birth", matters:"Checks Appearance, Pulse, Grimace, Activity, Respiration. Scores of 7–10 are normal. Lower scores prompt additional support — not panic.", doula:"If client hears a low APGAR and panics: 'APGAR is a starting point — the team is already responding. It doesn't tell the full story of your baby.'" },
];

const escalationScenarios = [
  { id:"strip", title:"FHR Tracing Becomes Concerning", icon:"📉", color:C.coral,
    clinical:"Provider sees repetitive late or variable decelerations. May reduce Pitocin, give oxygen, change position, or recommend cesarean.",
    family:"Terror. Tunnel vision. Difficulty processing words. May freeze or say yes to everything.",
    grounding:["One hand on client's arm or shoulder","Slow, audible breathing for them to match","'I'm right here. Breathe with me. In... and out.'","One piece of information at a time"],
    questions:["'What is the strip showing you right now?'","'What are you doing first to respond to this?'","'Is this urgent or do we have a few minutes to understand?'","'What does baby's response to that tell you?'"],
    outside:"Do not interpret the strip. Do not say 'that looks bad' or 'don't worry.' Do not suggest a specific intervention.",
    escalate:"If staff are moving fast and client is signing without understanding: 'Can we get 60 seconds to make sure she understands what she's signing?'" },
  { id:"progress", title:"Labor Not Progressing", icon:"⏳", color:C.gold,
    clinical:"No cervical change over 2+ hours in active labor. Provider may recommend Pitocin, amniotomy, or begin cesarean discussion.",
    family:"Discouragement, fear of 'failing,' confusion about why the body 'isn't working.'",
    grounding:["Normalize that labor plateaus are common","'Your body has been working hard — plateaus are part of the process'","Redirect to what is happening vs what isn't"],
    questions:["'How long have we been at this dilation?'","'What interventions are being recommended and in what order?'","'What are the risks and benefits of each option?'","'What happens if we wait another hour?'"],
    outside:"Do not assure client 'you'll dilate soon.' Do not suggest specific interventions. Do not express frustration with the care team.",
    escalate:"If client seems to be consenting without understanding: 'Can we pause for two minutes to make sure she's clear on the options before deciding?'" },
  { id:"unplannedcs", title:"Unexpected Cesarean Recommended", icon:"🏥", color:C.slate,
    clinical:"Provider recommends cesarean due to non-progress, non-reassuring status, or clinical concern.",
    family:"Grief, shock, guilt ('I failed'), fear of surgery, rapid information overload.",
    grounding:["Validate the emotional weight: 'This is a big shift and it makes sense to feel emotional'","'You haven't failed — you're making a decision with the information you have'","Name the plan: 'Here's what happens next...'"],
    questions:["'Is this an emergency or do we have time to ask a few questions?'","'What specifically is driving this recommendation?'","'Can my partner and doula be in the OR?'","'What does a family-centered cesarean look like here?'"],
    outside:"Do not try to prevent the cesarean. Do not say 'are you sure you want this?' Do not process your own feelings in front of the client.",
    escalate:"If client is being moved to OR without orientation: 'Can someone take 2 minutes to walk her through what's about to happen?'" },
  { id:"ppbleed", title:"Postpartum Bleeding Increases", icon:"🩸", color:C.warn,
    clinical:"Nurse identifies heavy lochia, boggy uterus, or increasing pad saturation. Fundal massage, Pitocin, and monitoring intensify.",
    family:"Fear, feeling something is wrong, disorientation from pain or medication.",
    grounding:["Stay physically close and calm","'The team is watching this carefully — you're in the right place'","Do not mask your own alarm — stay steady"],
    questions:["'What is her current blood loss estimate?'","'What interventions are being used and are they working?'","'Is her blood pressure stable?'","'What is the plan if this continues?'"],
    outside:"Do not assess bleeding severity yourself. Do not say 'that doesn't look like too much.'",
    escalate:"If client is getting pale, clammy, or confused and staff haven't been updated in several minutes: alert the nurse directly — do not wait." },
  { id:"overwhelm", title:"Client Stops Processing Information", icon:"🫧", color:C.lavender,
    clinical:"Client has gone silent, is giving one-word answers, or saying yes to everything. Prefrontal cortex has effectively gone offline from stress.",
    family:"Appears calm but isn't processing. May not remember this conversation. May consent without comprehension.",
    grounding:["Make physical contact","Reduce your own language to 3–5 word phrases","'Look at me. Breathe. I'm here.'","Ask one yes/no question at a time"],
    questions:["Ask the PROVIDER: 'She seems overwhelmed — can we slow down for 60 seconds before she decides anything?'","Ask the CLIENT: 'Do you want me to ask the questions for now while you just breathe?'"],
    outside:"Do not speak on behalf of the client without permission. Do not make decisions for her.",
    escalate:"If decisions are being pressed rapidly on a client who is clearly not processing: request a patient advocate or charge nurse." },
];

const quizzes = [
  { q:"What does 'moderate variability' on a fetal monitor strip indicate?", options:["Baby's heart rate is too fast","Baby is likely well-oxygenated and neurologically responsive","Contractions are too frequent","The epidural is affecting the reading"], correct:1, exp:"Moderate variability (6–25 bpm beat-to-beat fluctuation) is one of the most reassuring signs on a fetal monitor. It indicates that the baby's autonomic nervous system is intact and responsive — generally a sign of adequate oxygenation." },
  { q:"A doula's appropriate response when a provider mentions 'variable decelerations' is:", options:["Tell the client not to worry, it's probably fine","Explain to the client what variable decelerations mean clinically","Help the client stay calm and form a question to ask the provider","Ask the nurse to turn down the Pitocin"], correct:2, exp:"Doulas do not interpret clinical findings — that is the provider's role. The doula's job is to maintain the client's calm so she can absorb information and ask informed questions. Telling her not to worry dismisses the concern; interpreting it crosses scope." },
  { q:"Postpartum preeclampsia most commonly develops:", options:["Only before hospital discharge","Only during the first 24 hours","Up to 6 weeks after birth","Only in women who had preeclampsia during pregnancy"], correct:2, exp:"Postpartum preeclampsia can develop up to 6 weeks after birth — often after hospital discharge. It can affect women with no prenatal history of preeclampsia. Doulas must ensure clients know the warning signs: severe headache, visual changes, and upper right abdominal pain." },
  { q:"The BRAIN decision-making tool stands for:", options:["Body, Rest, Awareness, Intervention, Needs","Benefits, Risks, Alternatives, Intuition, Nothing (wait)","Birth, Recovery, Advocacy, Information, Nourishment","Breathing, Relaxation, Attention, Integration, Nurturing"], correct:1, exp:"BRAIN (Benefits, Risks, Alternatives, Intuition, Nothing/wait) is a structured framework for slowing consent conversations. It ensures all relevant information is considered before a decision is made under pressure." },
  { q:"Tachysystole refers to:", options:["A baby's heart rate above 160 bpm","More than 5 contractions in 10 minutes","A cervix that is not dilating","Postpartum bleeding heavier than expected"], correct:1, exp:"Tachysystole means more than 5 contractions in a 10-minute window. This reduces the rest period between contractions and can decrease oxygen delivery to the baby — most commonly a concern when Pitocin is being used." },
  { q:"Which of the following is WITHIN a doula's scope of practice?", options:["Recommending a client refuse Pitocin augmentation","Assessing cervical dilation during labor","Helping a client identify questions to ask about a proposed intervention","Interpreting fetal monitor strip patterns independently"], correct:2, exp:"Doulas help clients communicate with their care team — not replace clinical staff. Forming questions about proposed interventions is core doula work. Refusing interventions, performing clinical assessments, and independently interpreting clinical data are all outside scope." },
];

const myths = [
  { m:"If the doula reads the fetal strip, they can tell the client what it means", f:"Fetal monitor interpretation requires clinical training and licensure. Doulas can learn to recognize basic patterns for their own context, but they never communicate clinical interpretations to clients. Their role is to help clients ask questions — not to be the one answering them.", id:"m1" },
  { m:"A 10cm dilation means it's time to push immediately", f:"Full dilation is not a push command. Many providers support laboring down — allowing the baby to descend naturally before pushing begins. This can reduce exhaustion and improve outcomes. Clients have the right to ask about this option.", id:"m2" },
  { m:"A low APGAR score means the baby is not healthy", f:"APGAR scores are a snapshot at 1 and 5 minutes — not a diagnosis or a prediction. Many babies score low initially and are completely well. A score of 7–10 is normal. Lower scores prompt additional assessment and support, not panic.", id:"m3" },
  { m:"Asking questions during labor will annoy the care team and lead to worse care", f:"Research consistently shows that informed patients have better experiences and outcomes. Asking questions is a patient right, not a behavioral problem. Most providers welcome engaged patients. A doula who helps clients ask questions respectfully is a clinical asset.", id:"m4" },
  { m:"If you had a cesarean, you can't do skin-to-skin or breastfeed right away", f:"Family-centered cesarean practice supports immediate or early skin-to-skin in the OR or recovery room. Breastfeeding can begin in the recovery room in most cases. Neither a cesarean incision nor anesthesia prevents this — it requires asking and planning proactively.", id:"m5" },
  { m:"Postpartum hemorrhage only happens in the delivery room", f:"PPH can occur at home, days or weeks after birth. Delayed PPH (also called secondary PPH) can be caused by retained placental tissue, infection, or subinvolution. Any report of sudden heavy bleeding after discharge is urgent — not something to monitor overnight.", id:"m6" },
];

const branchScenarios = [
  { id:"b1", title:"The nurse mentions 'variable decelerations'", color:C.coral,
    setup:"You're with a client in active labor. The nurse reviews the strip and says to her colleague: 'I'm seeing some variable decels — I'm going to let Dr. Chen know.' Your client grips your hand. What do you do?",
    choices:[
      { text:"Say 'Variable decels can be caused by cord compression — it might mean they'll recommend a cesarean.'", outcome:"wrong", feedback:"This is clinical interpretation — and potentially inaccurate. Saying this plants panic and crosses scope. Variable decelerations have multiple causes, many of which are benign and self-resolving." },
      { text:"Say 'Don't worry, I'm sure it's nothing serious.'", outcome:"wrong", feedback:"Minimizing a clinical concern the care team is actively watching is not honest support. If something does escalate, the client will feel deceived. Never minimize what the team is taking seriously." },
      { text:"Hold her hand, breathe with her, and quietly say 'The nurse is keeping a close eye on things — that's exactly what they're here for. When she comes back, would you like me to help you ask what she's watching?'", outcome:"correct", feedback:"This is the strongest response. You've acknowledged her fear without amplifying it, grounded her physically, and set up an informed consent moment. You stayed in scope and in support." },
      { text:"Immediately go ask the nurse what the decelerations mean.", outcome:"partial", feedback:"Getting information proactively is thoughtful — but do this with the client, not without her. She needs to be the one asking her own questions. Your role is to help her ask, not to gather information and relay it back." },
    ]},
  { id:"b2", title:"Pitocin is being increased and contractions intensify", color:C.teal,
    setup:"Your client's Pitocin has just been increased. Contractions are now 2 minutes apart and she is struggling significantly between them, barely recovering before the next one hits. She looks at you and says 'Something is wrong — this is too much.' What do you do?",
    choices:[
      { text:"Tell her: 'Pitocin contractions are always harder than natural ones — this is normal, just breathe.'", outcome:"wrong", feedback:"While Pitocin contractions can be more intense, her report that 'something is wrong' deserves clinical attention. Reassuring her out of reporting her experience could mean missing tachysystole or another concern." },
      { text:"Tell her: 'You should ask them to turn it down — you're right, this is too much.'", outcome:"wrong", feedback:"You cannot advise a specific clinical action. Suggesting she demand a specific dosing change crosses into directing care. Your job is to help her communicate her experience, not to prescribe the solution." },
      { text:"Say 'I hear you. Let's tell the nurse exactly what you just told me.' Then call the nurse and let your client speak: 'She wants to tell you how she's feeling right now.'", outcome:"correct", feedback:"Perfect. You validated her experience, prepared her to report it, and handed the clinical moment to the clinical team. Her report will be taken more seriously coming directly from her." },
      { text:"Increase your comfort measures and help her breathe through it without mentioning it to staff.", outcome:"wrong", feedback:"If a client believes something is wrong, the nursing staff should know. Not passing on her concern — even to try to help her cope — can mean a real clinical issue goes unaddressed." },
    ]},
  { id:"b3", title:"A client is told she may need a cesarean", color:C.slate,
    setup:"The provider enters and says: 'We've been at 9cm for 3 hours with good Pitocin and position changes. Baby's strip is showing some changes I want to watch. If we don't see progress in the next 30 minutes, we're going to talk about a cesarean.' Your client bursts into tears. What do you do first?",
    choices:[
      { text:"Immediately say 'You can refuse this — it's your right to keep trying.'", outcome:"wrong", feedback:"This is advocacy that crosses the line into directing clinical care and potentially dangerous advice. A client who refuses a clinically indicated cesarean based on a doula's statement could be harmed. This is not your call to make." },
      { text:"Hold her hand and say nothing — let her cry for a moment before speaking.", outcome:"correct", feedback:"Silence and presence first. The most important thing in this moment is that she doesn't feel alone. She cannot process information while actively overwhelmed. Let the emotion move, then move into communication support." },
      { text:"Immediately ask the provider all your questions about why the cesarean is needed.", outcome:"partial", feedback:"Good instinct — but do this WITH her, not instead of her. And not while she is still actively crying. Ground her first, then support the conversation together." },
      { text:"Say: 'A cesarean is not a failure. Many healthy babies are born this way. You should feel good about this decision.'", outcome:"wrong", feedback:"She hasn't made a decision yet. And telling someone how they 'should' feel dismisses the grief of a changed birth experience. Acknowledge what she's feeling before reframing anything." },
    ]},
];

const navItems=[
  {id:"careflow",label:"Care Flow",short:"Care Flow",icon:"🗺️"},
  {id:"strips",label:"Fetal Monitoring",short:"Strips",icon:"📊"},
  {id:"interventions",label:"Interventions",short:"Interventions",icon:"🔬"},
  {id:"cesarean",label:"Cesarean Guide",short:"Cesarean",icon:"🏥"},
  {id:"labs",label:"Lab Values",short:"Labs",icon:"🧪"},
  {id:"decoder",label:"Terminology",short:"Decoder",icon:"📖"},
  {id:"escalation",label:"Escalation",short:"Escalation",icon:"⚡"},
  {id:"scenarios",label:"Scenario Training",short:"Scenarios",icon:"🎭"},
  {id:"learning",label:"Quizzes & Myths",short:"Learn",icon:"📚"},
];

const sectionMeta={
  careflow:{title:"Clinical Concepts Care Flow",sub:"How clinical language and procedures appear across labor, birth, and postpartum — click any stage to explore"},
  strips:{title:"Fetal Monitoring: What You're Seeing",sub:"Pattern recognition for learning purposes — not clinical interpretation. What each pattern means and what to ask."},
  interventions:{title:"Common Interventions Explorer",sub:"Click any intervention to understand what it is, why it's recommended, and how doulas provide scope-appropriate support"},
  cesarean:{title:"Cesarean Birth Guide",sub:"Pre-op through Day 3 — what clients experience physically and emotionally, and how doulas support each phase"},
  labs:{title:"Postpartum Lab Values That Matter",sub:"Clinical indicators doulas may hear about, in plain language — and when to encourage urgent follow-up"},
  decoder:{title:"Medical Terminology Decoder",sub:"Click any term to reveal its plain-language translation and the doula-appropriate response"},
  escalation:{title:"When Clinical Situations Escalate",sub:"High-stakes moments — what's happening, how families feel, and how doulas hold space without crossing into clinical territory"},
  scenarios:{title:"Scenario-Based Training",sub:"Practice your responses to real clinical moments — with branching choices and guided feedback"},
  learning:{title:"Knowledge Checks & Myth Busting",sub:"Quiz yourself and challenge the misconceptions that can compromise doula effectiveness"},
};

// ─── SECTION COMPONENTS ───────────────────────────────────────────────────────

function ScopeReminder({text}){
  return (
    <div style={{background:"rgba(201,168,76,0.08)",border:"1px solid rgba(201,168,76,0.22)",borderRadius:10,padding:"10px 14px",marginTop:12,display:"flex",gap:10,alignItems:"flex-start"}}>
      <span style={{fontSize:14,flexShrink:0}}>⚖️</span>
      <div style={{fontSize:11.5,color:C.gold,lineHeight:1.55,fontFamily:"'DM Mono',monospace"}}><strong>SCOPE REMINDER:</strong> {text}</div>
    </div>
  );
}

function CareFlowSection(){
  const [active,setActive]=useState(null);
  const s=careFlowStages.find(st=>st.id===active);
  return (
    <div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
        {careFlowStages.map(st=>(
          <button key={st.id} onClick={()=>setActive(active===st.id?null:st.id)} style={{
            flex:"1 1 120px",background:active===st.id?`${st.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${active===st.id?st.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:13,padding:"13px 11px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:20,marginBottom:4}}>{st.icon}</div>
            <div style={{fontSize:11,color:active===st.id?st.color:C.muted,fontFamily:"'DM Mono',monospace",lineHeight:1.3}}>{st.label}</div>
            <div style={{fontSize:9,color:C.faint,fontFamily:"'DM Mono',monospace",marginTop:2}}>{st.weeks}</div>
          </button>
        ))}
      </div>
      {s&&(
        <div style={{background:`linear-gradient(135deg,${s.color}0e,rgba(8,12,20,0.5))`,border:`1px solid ${s.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 210px"}}>
              <div style={{fontSize:10,color:s.color,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:8}}>KEY CLINICAL CONCEPTS</div>
              {s.concepts.map((c,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:6}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:s.color,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:12,color:C.muted,lineHeight:1.5}}>{c}</span>
                </div>
              ))}
              <div style={{marginTop:14,fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:6}}>COMMON TERMS</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                {s.terms.map((t,i)=>(
                  <span key={i} style={{background:`${s.color}14`,border:`1px solid ${s.color}28`,borderRadius:20,padding:"3px 10px",fontSize:10.5,color:s.color,fontFamily:"'DM Mono',monospace"}}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{flex:"1 1 220px"}}>
              <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.08)",borderRadius:12,padding:14,marginBottom:12}}>
                <div style={{fontSize:10,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:6}}>👂 WHAT FAMILIES ARE HEARING</div>
                <p style={{fontSize:12,color:"rgba(232,238,240,0.72)",lineHeight:1.65,fontStyle:"italic",margin:0}}>{s.hearing}</p>
              </div>
              <div style={{background:`${s.color}0c`,border:`1px solid ${s.color}22`,borderRadius:12,padding:14,marginBottom:12}}>
                <div style={{fontSize:10,color:s.color,fontFamily:"'DM Mono',monospace",marginBottom:6}}>🌸 DOULA ROLE</div>
                <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{s.doula}</p>
              </div>
              <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.08)",borderRadius:12,padding:14}}>
                <div style={{fontSize:10,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:8}}>❓ QUESTIONS TO ENCOURAGE</div>
                {s.ask.map((a,i)=>(
                  <div key={i} style={{display:"flex",gap:8,marginBottom:6}}>
                    <span style={{color:C.teal,fontSize:11,flexShrink:0}}>›</span>
                    <span style={{fontSize:12,color:"rgba(232,238,240,0.72)",lineHeight:1.5,fontStyle:"italic"}}>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Click a care stage to explore clinical concepts and doula support actions</div>}
    </div>
  );
}

function StripSection(){
  const [active,setActive]=useState(null);
  const p=stripPatterns.find(sp=>sp.id===active);
  return (
    <div>
      <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.08)",borderRadius:14,padding:16,marginBottom:20}}>
        <div style={{fontSize:10,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:6}}>📌 CORE PRINCIPLE</div>
        <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>Doulas do not interpret fetal monitor strips — that is the licensed provider's role. This section teaches you to <em>recognize what's being discussed</em> so you can help clients stay calm and ask informed questions. Understanding is not interpreting.</p>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:18}}>
        {stripPatterns.map(sp=>(
          <button key={sp.id} onClick={()=>setActive(active===sp.id?null:sp.id)} style={{
            flex:"1 1 140px",background:active===sp.id?`${sp.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${active===sp.id?sp.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{sp.icon}</div>
            <div style={{fontSize:13,color:active===sp.id?sp.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600}}>{sp.label}</div>
          </button>
        ))}
      </div>
      {p&&(
        <div style={{background:`linear-gradient(135deg,${p.color}0e,rgba(8,12,20,0.5))`,border:`1px solid ${p.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 220px"}}>
              <div style={{background:"rgba(160,200,220,0.05)",border:"1px solid rgba(160,200,220,0.09)",borderRadius:10,padding:12,marginBottom:10}}>
                <div style={{fontSize:9.5,color:C.faint,fontFamily:"'DM Mono',monospace",marginBottom:4}}>CLINICAL NORMAL RANGE</div>
                <div style={{fontSize:12,color:p.color,fontFamily:"'DM Mono',monospace"}}>{p.normal}</div>
              </div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:6}}>PLAIN LANGUAGE</div>
                <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>{p.simple}</p>
              </div>
              <div style={{background:"rgba(217,112,112,0.07)",border:"1px solid rgba(217,112,112,0.18)",borderRadius:10,padding:12}}>
                <div style={{fontSize:9.5,color:C.warn,fontFamily:"'DM Mono',monospace",marginBottom:5}}>WHEN CONCERN IS RAISED</div>
                <p style={{fontSize:12,color:"rgba(232,238,240,0.65)",lineHeight:1.55,margin:0}}>{p.concern}</p>
              </div>
            </div>
            <div style={{flex:"1 1 220px"}}>
              <div style={{background:`${p.color}10`,border:`1px solid ${p.color}25`,borderRadius:12,padding:14,marginBottom:12}}>
                <div style={{fontSize:10,color:p.color,fontFamily:"'DM Mono',monospace",marginBottom:8}}>❓ WHAT TO ENCOURAGE CLIENTS TO ASK</div>
                {p.whatask.map((a,i)=>(
                  <div key={i} style={{display:"flex",gap:8,marginBottom:6}}>
                    <span style={{color:p.color,flexShrink:0}}>›</span>
                    <span style={{fontSize:12,color:"rgba(232,238,240,0.72)",lineHeight:1.5,fontStyle:"italic"}}>{a}</span>
                  </div>
                ))}
              </div>
              <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.08)",borderRadius:12,padding:14}}>
                <div style={{fontSize:10,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:6}}>🌸 DOULA ROLE</div>
                <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{p.doula}</p>
              </div>
              <ScopeReminder text="You recognize patterns for context. You do not tell clients what patterns mean clinically or predict outcomes." />
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Click a strip element to explore what it measures and what to ask</div>}
    </div>
  );
}

function InterventionsSection(){
  const [active,setActive]=useState(null);
  const [tab,setTab]=useState("what");
  const inv=interventions.find(i=>i.id===active);
  const tabs=[{id:"what",l:"📋 What It Is"},{id:"why",l:"🔍 Why Recommended"},{id:"feels",l:"💭 Client Experience"},{id:"questions",l:"❓ Questions"},{id:"doula",l:"🌸 Doula Role"}];
  return (
    <div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:20}}>
        {interventions.map(i=>(
          <button key={i.id} onClick={()=>{setActive(active===i.id?null:i.id);setTab("what");}} style={{
            flex:"1 1 120px",background:active===i.id?`${i.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${active===i.id?i.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:13,padding:"13px 11px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:20,marginBottom:5}}>{i.icon}</div>
            <div style={{fontSize:12,color:active===i.id?i.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{i.label}</div>
            <div style={{fontSize:9,color:C.faint,fontFamily:"'DM Mono',monospace",marginTop:2}}>{i.sub}</div>
          </button>
        ))}
      </div>
      {inv&&(
        <div style={{background:`linear-gradient(135deg,${inv.color}0c,rgba(8,12,20,0.5))`,border:`1px solid ${inv.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:16}}>
            {tabs.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{
                background:tab===t.id?`${inv.color}20`:"rgba(160,200,220,0.05)",
                border:`1px solid ${tab===t.id?inv.color:"rgba(160,200,220,0.1)"}`,
                borderRadius:20,padding:"5px 13px",fontSize:11.5,
                fontFamily:"'DM Mono',monospace",color:tab===t.id?inv.color:C.muted,cursor:"pointer",transition:"all 0.2s",
              }}>{t.l}</button>
            ))}
          </div>
          {tab==="what"&&<p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,margin:0}}>{inv.what}</p>}
          {tab==="why"&&<div style={{display:"flex",flexDirection:"column",gap:7}}>{inv.why.map((w,i)=><div key={i} style={{display:"flex",gap:9}}><div style={{width:5,height:5,borderRadius:"50%",background:inv.color,flexShrink:0,marginTop:6}}/><span style={{fontSize:13,color:C.muted,lineHeight:1.55}}>{w}</span></div>)}</div>}
          {tab==="feels"&&<p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,margin:0}}>{inv.feels}</p>}
          {tab==="questions"&&(
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {inv.questions.map((q,i)=>(
                <div key={i} style={{background:`${inv.color}0c`,border:`1px solid ${inv.color}22`,borderRadius:10,padding:"10px 14px",fontSize:13,color:"rgba(232,238,240,0.75)",fontStyle:"italic",lineHeight:1.55}}>{q}</div>
              ))}
            </div>
          )}
          {tab==="doula"&&(
            <>
              <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,marginBottom:14}}>{inv.doula}</p>
              <ScopeReminder text={inv.scope} />
            </>
          )}
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Select an intervention to explore what it is, why it's used, and your doula role</div>}
    </div>
  );
}

function CesareanSection(){
  const [active,setActive]=useState("preop");
  const [view,setView]=useState("physical");
  const ph=csPhases.find(p=>p.id===active);
  const views=[{id:"physical",l:"🩺 Physical"},{id:"emotional",l:"💭 Emotional"},{id:"doula",l:"🌸 Doula Support"},{id:"script",l:"💬 Script"}];
  return (
    <div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>
        {csPhases.map(p=>(
          <button key={p.id} onClick={()=>{setActive(p.id);setView("physical");}} style={{
            flex:"1 1 130px",background:active===p.id?`${p.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${active===p.id?p.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:13,padding:"13px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:20,marginBottom:5}}>{p.icon}</div>
            <div style={{fontSize:12,color:active===p.id?p.color:C.muted,fontFamily:"'DM Mono',monospace"}}>{p.label}</div>
          </button>
        ))}
      </div>
      {ph&&(
        <div style={{background:`linear-gradient(135deg,${ph.color}0e,rgba(8,12,20,0.5))`,border:`1px solid ${ph.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:16}}>
            {views.map(v=>(
              <button key={v.id} onClick={()=>setView(v.id)} style={{
                background:view===v.id?`${ph.color}20`:"rgba(160,200,220,0.05)",
                border:`1px solid ${view===v.id?ph.color:"rgba(160,200,220,0.1)"}`,
                borderRadius:20,padding:"5px 14px",fontSize:11.5,
                fontFamily:"'DM Mono',monospace",color:view===v.id?ph.color:C.muted,cursor:"pointer",transition:"all 0.2s",
              }}>{v.l}</button>
            ))}
          </div>
          {(view==="physical"||view==="emotional")&&(
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:10}}>
              {ph[view].map((item,i)=>(
                <div key={i} style={{background:"rgba(160,200,220,0.03)",border:"1px solid rgba(160,200,220,0.07)",borderRadius:10,padding:13}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:ph.color,marginBottom:8}}/>
                  <div style={{fontSize:12.5,color:C.muted,lineHeight:1.6}}>{item}</div>
                </div>
              ))}
            </div>
          )}
          {view==="doula"&&(
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {ph.doula.map((d,i)=>(
                <div key={i} style={{display:"flex",gap:10,background:"rgba(160,200,220,0.03)",border:"1px solid rgba(160,200,220,0.07)",borderRadius:10,padding:12}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:ph.color,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:13,color:C.muted,lineHeight:1.55}}>{d}</span>
                </div>
              ))}
            </div>
          )}
          {view==="script"&&(
            <div style={{background:`${ph.color}0e`,border:`1px solid ${ph.color}28`,borderRadius:14,padding:18}}>
              <div style={{fontSize:10,color:ph.color,fontFamily:"'DM Mono',monospace",marginBottom:8}}>💬 SAMPLE SCRIPT</div>
              <p style={{fontSize:13.5,color:"rgba(232,238,240,0.8)",lineHeight:1.75,fontStyle:"italic",margin:0}}>{ph.script}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function LabsSection(){
  const [active,setActive]=useState(null);
  const lv=labValues.find(l=>l.id===active);
  return (
    <div>
      <div style={{background:"rgba(201,168,76,0.07)",border:"1px solid rgba(201,168,76,0.2)",borderRadius:12,padding:14,marginBottom:18}}>
        <div style={{fontSize:10,color:C.gold,fontFamily:"'DM Mono',monospace",marginBottom:5}}>📌 HOW TO USE THIS SECTION</div>
        <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>Doulas do not interpret lab results or advise on treatment. This section helps you understand what clinical terms mean in plain language — so you can recognize when a client needs to ask questions, follow up, or seek urgent care.</p>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:18}}>
        {labValues.map(lv=>(
          <button key={lv.id} onClick={()=>setActive(active===lv.id?null:lv.id)} style={{
            flex:"1 1 155px",background:active===lv.id?`${lv.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${active===lv.id?lv.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:10,color:lv.color,fontFamily:"'DM Mono',monospace",marginBottom:4,letterSpacing:"0.1em"}}>{lv.abbr}</div>
            <div style={{fontSize:13,color:active===lv.id?lv.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{lv.label}</div>
          </button>
        ))}
      </div>
      {lv&&(
        <div style={{background:`linear-gradient(135deg,${lv.color}0c,rgba(8,12,20,0.5))`,border:`1px solid ${lv.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 220px"}}>
              <div style={{background:"rgba(160,200,220,0.05)",borderRadius:10,padding:10,marginBottom:12,border:"1px solid rgba(160,200,220,0.09)"}}>
                <div style={{fontSize:9.5,color:C.faint,fontFamily:"'DM Mono',monospace",marginBottom:3}}>REFERENCE RANGE</div>
                <div style={{fontSize:11.5,color:lv.color,fontFamily:"'DM Mono',monospace"}}>{lv.normal}</div>
              </div>
              <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:6}}>IN PLAIN LANGUAGE</div>
              <p style={{fontSize:13,color:C.muted,lineHeight:1.65,marginBottom:14}}>{lv.simple}</p>
              <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:6}}>WHAT CONCERN LOOKS LIKE</div>
              <p style={{fontSize:12.5,color:"rgba(232,238,240,0.65)",lineHeight:1.6,margin:0}}>{lv.concern}</p>
            </div>
            <div style={{flex:"1 1 200px"}}>
              <div style={{background:`${lv.color}0e`,border:`1px solid ${lv.color}28`,borderRadius:12,padding:14,marginBottom:12}}>
                <div style={{fontSize:10,color:lv.color,fontFamily:"'DM Mono',monospace",marginBottom:6}}>🌸 DOULA RESPONSE</div>
                <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{lv.doula}</p>
              </div>
              <div style={{background:"rgba(217,112,112,0.08)",border:"1px solid rgba(217,112,112,0.22)",borderRadius:12,padding:14}}>
                <div style={{fontSize:10,color:C.warn,fontFamily:"'DM Mono',monospace",marginBottom:6}}>⚠️ WHEN TO ENCOURAGE URGENT FOLLOW-UP</div>
                <p style={{fontSize:12.5,color:"rgba(232,238,240,0.7)",lineHeight:1.55,margin:0}}>{lv.whento}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Click a lab value to understand what it measures and when to encourage urgent provider contact</div>}
    </div>
  );
}

function DecoderSection(){
  const [active,setActive]=useState(null);
  const [search,setSearch]=useState("");
  const filtered=glossary.filter(g=>g.term.toLowerCase().includes(search.toLowerCase())||g.plain.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search terms..." style={{
        width:"100%",background:"rgba(160,200,220,0.06)",border:"1px solid rgba(160,200,220,0.14)",
        borderRadius:10,padding:"10px 14px",color:C.cream,fontSize:12.5,fontFamily:"'DM Mono',monospace",
        outline:"none",marginBottom:16,boxSizing:"border-box",
      }}/>
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {filtered.map(g=>{
          const isOpen=active===g.term;
          return (
            <div key={g.term} onClick={()=>setActive(isOpen?null:g.term)} style={{
              background:isOpen?"rgba(160,200,220,0.07)":"rgba(160,200,220,0.03)",
              border:`1px solid ${isOpen?"rgba(160,200,220,0.2)":"rgba(160,200,220,0.07)"}`,
              borderRadius:12,padding:"13px 16px",cursor:"pointer",transition:"all 0.2s",
            }}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12}}>
                <div>
                  <span style={{fontSize:14,color:C.teal,fontFamily:"'Cormorant Garamond',serif",fontWeight:600}}>{g.term}</span>
                  <span style={{fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",marginLeft:10}}>→ {g.plain}</span>
                </div>
                <span style={{fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",flexShrink:0}}>{isOpen?"▲":"▼"}</span>
              </div>
              {isOpen&&(
                <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid rgba(160,200,220,0.08)"}}>
                  <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
                    <div style={{flex:"1 1 180px"}}>
                      <div style={{fontSize:9.5,color:C.faint,fontFamily:"'DM Mono',monospace",marginBottom:4}}>WHERE IT COMES UP</div>
                      <p style={{fontSize:12,color:C.muted,lineHeight:1.55,marginBottom:10}}>{g.context}</p>
                      <div style={{fontSize:9.5,color:C.faint,fontFamily:"'DM Mono',monospace",marginBottom:4}}>WHY IT MATTERS</div>
                      <p style={{fontSize:12,color:C.muted,lineHeight:1.55,margin:0}}>{g.matters}</p>
                    </div>
                    <div style={{flex:"1 1 180px",background:"rgba(91,163,176,0.08)",border:"1px solid rgba(91,163,176,0.2)",borderRadius:10,padding:12}}>
                      <div style={{fontSize:9.5,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:6}}>🌸 DOULA RESPONSE</div>
                      <p style={{fontSize:12,color:"rgba(232,238,240,0.72)",lineHeight:1.6,margin:0}}>{g.doula}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EscalationSection(){
  const [active,setActive]=useState(null);
  const s=escalationScenarios.find(sc=>sc.id===active);
  return (
    <div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:20}}>
        {escalationScenarios.map(sc=>(
          <button key={sc.id} onClick={()=>setActive(active===sc.id?null:sc.id)} style={{
            flex:"1 1 140px",background:active===sc.id?`${sc.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${active===sc.id?sc.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{sc.icon}</div>
            <div style={{fontSize:12,color:active===sc.id?sc.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{sc.title}</div>
          </button>
        ))}
      </div>
      {s&&(
        <div style={{background:`linear-gradient(135deg,${s.color}0c,rgba(8,12,20,0.5))`,border:`1px solid ${s.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 210px"}}>
              <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.08)",borderRadius:11,padding:13,marginBottom:12}}>
                <div style={{fontSize:9.5,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🩺 WHAT MAY BE HAPPENING CLINICALLY</div>
                <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{s.clinical}</p>
              </div>
              <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.08)",borderRadius:11,padding:13,marginBottom:12}}>
                <div style={{fontSize:9.5,color:C.lavender,fontFamily:"'DM Mono',monospace",marginBottom:5}}>💭 HOW FAMILIES COMMONLY FEEL</div>
                <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{s.family}</p>
              </div>
              <div style={{background:"rgba(217,112,112,0.07)",border:"1px solid rgba(217,112,112,0.18)",borderRadius:11,padding:13}}>
                <div style={{fontSize:9.5,color:C.warn,fontFamily:"'DM Mono',monospace",marginBottom:5}}>⚖️ OUTSIDE DOULA SCOPE</div>
                <p style={{fontSize:12,color:"rgba(232,238,240,0.62)",lineHeight:1.55,margin:0}}>{s.outside}</p>
              </div>
            </div>
            <div style={{flex:"1 1 210px"}}>
              <div style={{background:`${s.color}0e`,border:`1px solid ${s.color}25`,borderRadius:11,padding:13,marginBottom:12}}>
                <div style={{fontSize:9.5,color:s.color,fontFamily:"'DM Mono',monospace",marginBottom:7}}>🌸 GROUNDING STRATEGIES</div>
                {s.grounding.map((g,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:6}}><div style={{width:4,height:4,borderRadius:"50%",background:s.color,flexShrink:0,marginTop:6}}/><span style={{fontSize:12,color:C.muted,lineHeight:1.5}}>{g}</span></div>)}
              </div>
              <div style={{background:`${s.color}0c`,border:`1px solid ${s.color}22`,borderRadius:11,padding:13,marginBottom:12}}>
                <div style={{fontSize:9.5,color:s.color,fontFamily:"'DM Mono',monospace",marginBottom:7}}>❓ QUESTIONS TO ENCOURAGE</div>
                {s.questions.map((q,i)=><div key={i} style={{display:"flex",gap:8,marginBottom:6}}><span style={{color:s.color,flexShrink:0,fontSize:11}}>›</span><span style={{fontSize:12,color:"rgba(232,238,240,0.72)",lineHeight:1.5,fontStyle:"italic"}}>{q}</span></div>)}
              </div>
              <div style={{background:"rgba(201,168,76,0.09)",border:"1px solid rgba(201,168,76,0.25)",borderRadius:11,padding:13}}>
                <div style={{fontSize:9.5,color:C.gold,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🚨 WHEN TO ESCALATE TO MEDICAL STAFF</div>
                <p style={{fontSize:12,color:"rgba(232,238,240,0.72)",lineHeight:1.55,margin:0}}>{s.escalate}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Select an escalation scenario to explore clinical context, doula strategies, and scope boundaries</div>}
    </div>
  );
}

function ScenariosSection(){
  const [scIdx,setScIdx]=useState(0);
  const [chosen,setChosen]=useState(null);
  const sc=branchScenarios[scIdx];
  const choice=chosen!==null?sc.choices[chosen]:null;
  const outBg={correct:"rgba(122,175,138,0.15)",partial:"rgba(201,168,76,0.12)",wrong:"rgba(217,112,112,0.12)"};
  const outBdr={correct:C.sage,partial:C.gold,wrong:C.warn};
  const outLabel={correct:"✅ Strong Response",partial:"⚠️ Partial — There's a Better Way",wrong:"❌ Outside Scope or Unhelpful"};
  return (
    <div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>
        {branchScenarios.map((s,i)=>(
          <button key={s.id} onClick={()=>{setScIdx(i);setChosen(null);}} style={{
            flex:"1 1 155px",background:scIdx===i?`${s.color}18`:"rgba(160,200,220,0.04)",
            border:`1px solid ${scIdx===i?s.color:"rgba(160,200,220,0.08)"}`,
            borderRadius:12,padding:"12px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.2s",
          }}>
            <div style={{width:8,height:8,borderRadius:"50%",background:s.color,marginBottom:6}}/>
            <div style={{fontSize:11.5,color:scIdx===i?s.color:C.muted,fontFamily:"'DM Mono',monospace",lineHeight:1.3}}>{s.title}</div>
          </button>
        ))}
      </div>
      <div style={{background:`${sc.color}0c`,border:`1px solid ${sc.color}28`,borderRadius:18,padding:22}}>
        <div style={{fontSize:10,color:sc.color,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>📋 THE SCENARIO</div>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:C.cream,lineHeight:1.6,marginBottom:20}}>{sc.setup}</p>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:chosen!==null?18:0}}>
          {sc.choices.map((ch,i)=>{
            const isSel=chosen===i;
            return (
              <button key={i} onClick={()=>{if(chosen===null)setChosen(i);}} style={{
                background:isSel?outBg[ch.outcome]:"rgba(160,200,220,0.04)",
                border:`1px solid ${isSel?outBdr[ch.outcome]:"rgba(160,200,220,0.1)"}`,
                borderRadius:11,padding:"11px 15px",textAlign:"left",
                cursor:chosen===null?"pointer":"default",
                color:isSel?C.cream:C.muted,fontSize:13,lineHeight:1.5,transition:"all 0.25s",
              }}><span style={{opacity:0.5,fontFamily:"'DM Mono',monospace",fontSize:11}}>{String.fromCharCode(65+i)}. </span>{ch.text}</button>
            );
          })}
        </div>
        {choice&&(
          <div style={{background:outBg[choice.outcome],border:`1px solid ${outBdr[choice.outcome]}`,borderRadius:14,padding:18}}>
            <div style={{fontSize:11,color:outBdr[choice.outcome],fontFamily:"'DM Mono',monospace",marginBottom:8}}>{outLabel[choice.outcome]}</div>
            <p style={{fontSize:13.5,color:C.muted,lineHeight:1.65,margin:0}}>{choice.feedback}</p>
            {choice.outcome!=="correct"&&(
              <div style={{marginTop:14,paddingTop:12,borderTop:`1px solid ${outBdr[choice.outcome]}25`}}>
                <div style={{fontSize:10,color:C.sage,fontFamily:"'DM Mono',monospace",marginBottom:6}}>💡 STRONGER RESPONSE WOULD:</div>
                <p style={{fontSize:12.5,color:"rgba(232,238,240,0.7)",lineHeight:1.6,margin:0}}>
                  {choice.outcome==="wrong"?"Stay within scope by focusing on presence, grounding, and question-formation — rather than interpreting, advising, or directing clinical care.":"Build on the instinct but center the client more directly in the communication process."}
                </p>
              </div>
            )}
            <button onClick={()=>setChosen(null)} style={{marginTop:14,background:"rgba(160,200,220,0.07)",border:"1px solid rgba(160,200,220,0.15)",borderRadius:8,padding:"6px 16px",color:C.muted,fontSize:11,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>Try Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

function LearningSection(){
  const [qIdx,setQIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const [mythOpen,setMythOpen]=useState({});
  const q=quizzes[qIdx];
  const answer=(i)=>{if(sel!==null)return;setSel(i);if(i===q.correct)setScore(s=>s+1);};
  const next=()=>{if(qIdx<quizzes.length-1){setQIdx(q=>q+1);setSel(null);}else setDone(true);};
  const reset=()=>{setQIdx(0);setSel(null);setScore(0);setDone(false);};
  return (
    <div>
      <div style={{marginBottom:36}}>
        <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.18em",marginBottom:14}}>
          KNOWLEDGE CHECK {done?`— ${score}/${quizzes.length} CORRECT`:`— QUESTION ${qIdx+1} OF ${quizzes.length}`}
        </div>
        {!done?(
          <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.1)",borderRadius:16,padding:22}}>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:21,color:C.cream,lineHeight:1.5,marginBottom:18}}>{q.q}</p>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:sel!==null?16:0}}>
              {q.options.map((opt,i)=>{
                let bg="rgba(160,200,220,0.04)",bdr="rgba(160,200,220,0.1)",clr=C.muted;
                if(sel!==null){if(i===q.correct){bg="rgba(122,175,138,0.2)";bdr=C.sage;clr=C.sage;}else if(i===sel){bg="rgba(217,112,112,0.15)";bdr=C.warn;clr=C.warn;}}
                return <button key={i} onClick={()=>answer(i)} style={{background:bg,border:`1px solid ${bdr}`,borderRadius:10,padding:"10px 14px",textAlign:"left",cursor:sel!==null?"default":"pointer",color:clr,fontSize:13,fontFamily:"'DM Mono',monospace",transition:"all 0.2s"}}><span style={{opacity:0.5}}>{String.fromCharCode(65+i)}. </span>{opt}</button>;
              })}
            </div>
            {sel!==null&&(
              <>
                <div style={{background:"rgba(160,200,220,0.05)",border:"1px solid rgba(160,200,220,0.1)",borderRadius:10,padding:14,marginBottom:14,marginTop:16}}>
                  <div style={{fontSize:10,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:6}}>EXPLANATION</div>
                  <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>{q.exp}</p>
                </div>
                <button onClick={next} style={{background:`${C.teal}20`,border:`1px solid ${C.teal}`,borderRadius:10,padding:"8px 20px",color:C.teal,fontSize:12,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>{qIdx<quizzes.length-1?"Next Question →":"See Results →"}</button>
              </>
            )}
          </div>
        ):(
          <div style={{background:"rgba(160,200,220,0.04)",border:"1px solid rgba(160,200,220,0.1)",borderRadius:16,padding:28,textAlign:"center"}}>
            <div style={{fontSize:44,marginBottom:12}}>{score===quizzes.length?"🌟":score>=4?"🌸":"🌱"}</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:30,color:C.cream,marginBottom:8}}>{score}/{quizzes.length} Correct</div>
            <p style={{color:C.muted,fontSize:14,marginBottom:20,maxWidth:420,margin:"0 auto 20px"}}>{score===quizzes.length?"Excellent clinical literacy foundation.":score>=4?"Strong grasp — review the sections where you felt uncertain.":"Great start. The Care Flow, Decoder, and Interventions sections will build your confidence."}</p>
            <button onClick={reset} style={{background:`${C.teal}20`,border:`1px solid ${C.teal}`,borderRadius:10,padding:"8px 20px",color:C.teal,fontSize:12,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>Retry Quiz</button>
          </div>
        )}
      </div>
      <div>
        <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.18em",marginBottom:14}}>MYTH vs FACT — CLICK TO REVEAL</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {myths.map(mt=>{
            const open=!!mythOpen[mt.id];
            return (
              <div key={mt.id} onClick={()=>setMythOpen(p=>({...p,[mt.id]:!open}))} style={{background:open?"rgba(160,200,220,0.06)":"rgba(160,200,220,0.03)",border:`1px solid ${open?"rgba(160,200,220,0.18)":"rgba(160,200,220,0.07)"}`,borderRadius:12,padding:"14px 16px",cursor:"pointer",transition:"all 0.2s"}}>
                <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                  <span style={{fontSize:12,color:C.warn,fontFamily:"'DM Mono',monospace",flexShrink:0,marginTop:1}}>{open?"✗":"?"} MYTH:</span>
                  <span style={{fontSize:13,color:C.muted,lineHeight:1.5}}>{mt.m}</span>
                </div>
                {open&&<div style={{marginTop:10,paddingTop:10,borderTop:"1px solid rgba(160,200,220,0.08)",display:"flex",gap:12,alignItems:"flex-start"}}><span style={{fontSize:12,color:C.teal,fontFamily:"'DM Mono',monospace",flexShrink:0,marginTop:1}}>✓ FACT:</span><span style={{fontSize:13,color:"rgba(232,238,240,0.72)",lineHeight:1.6}}>{mt.f}</span></div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function ClinicalGuide(){
  const [section,setSection]=useState("careflow");
  const [ready,setReady]=useState(false);
  useEffect(()=>{setTimeout(()=>setReady(true),100);},[]);
  const meta=sectionMeta[section]||{title:"",sub:""};
  const idx=navItems.findIndex(n=>n.id===section);
  const prev=navItems[idx-1],next=navItems[idx+1];
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#080c14 0%,#0a0e18 50%,#0c0a14 100%)",fontFamily:"'Georgia',serif",color:C.cream}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Mono:wght@300;400;500&display=swap');button{outline:none;}*{box-sizing:border-box;}::-webkit-scrollbar{width:4px;height:4px;}::-webkit-scrollbar-thumb{background:rgba(91,163,176,0.2);border-radius:2px;}`}</style>
      <div style={{background:"rgba(8,12,20,0.92)",backdropFilter:"blur(24px)",borderBottom:"1px solid rgba(160,200,220,0.07)",padding:"20px 24px 0",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:1020,margin:"0 auto"}}>
          <div style={{opacity:ready?1:0,transform:ready?"none":"translateY(-10px)",transition:"all 0.5s ease"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:8,marginBottom:16}}>
              <div>
                <div style={{fontSize:9.5,letterSpacing:"0.32em",color:"rgba(232,238,240,0.28)",fontFamily:"'DM Mono',monospace",textTransform:"uppercase",marginBottom:4}}>Interactive Learning Guide · Birth Worker Series</div>
                <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(22px,3.8vw,36px)",margin:0,lineHeight:1.1,fontWeight:700,background:"linear-gradient(135deg,#E8EEF0,#5BA3B0,#C9A84C,#9B8FC0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  Clinical Concepts in Action
                  <span style={{fontWeight:400,fontStyle:"italic",fontSize:"0.68em"}}> — Understanding Without Overstepping</span>
                </h1>
              </div>
              <div style={{fontSize:10,color:"rgba(232,238,240,0.22)",fontFamily:"'DM Mono',monospace",textAlign:"right"}}>9 Sections · Labor → Postpartum</div>
            </div>
            <div style={{display:"flex",gap:0,overflowX:"auto",marginLeft:-4}}>
              {navItems.map(nav=>(
                <button key={nav.id} onClick={()=>setSection(nav.id)} style={{background:"transparent",border:"none",borderBottom:`2px solid ${section===nav.id?C.teal:"transparent"}`,padding:"8px 13px",cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap",color:section===nav.id?C.teal:"rgba(232,238,240,0.38)",fontSize:11,fontFamily:"'DM Mono',monospace"}}>{nav.icon} {nav.short}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{maxWidth:1020,margin:"0 auto",padding:"30px 20px 70px"}}>
        <div style={{opacity:ready?1:0,transform:ready?"none":"translateY(18px)",transition:"all 0.5s ease 0.08s"}}>
          <div style={{marginBottom:24}}>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(20px,3vw,30px)",margin:"0 0 4px",fontWeight:600}}>{meta.title}</h2>
            <p style={{color:C.faint,fontSize:12.5,margin:0,fontFamily:"'DM Mono',monospace"}}>{meta.sub}</p>
          </div>
          <div style={{background:"rgba(160,200,220,0.025)",border:"1px solid rgba(160,200,220,0.07)",borderRadius:22,padding:"26px 24px"}}>
            {section==="careflow"&&<CareFlowSection/>}
            {section==="strips"&&<StripSection/>}
            {section==="interventions"&&<InterventionsSection/>}
            {section==="cesarean"&&<CesareanSection/>}
            {section==="labs"&&<LabsSection/>}
            {section==="decoder"&&<DecoderSection/>}
            {section==="escalation"&&<EscalationSection/>}
            {section==="scenarios"&&<ScenariosSection/>}
            {section==="learning"&&<LearningSection/>}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:28,paddingTop:20,borderTop:"1px solid rgba(160,200,220,0.06)"}}>
            {prev?<button onClick={()=>setSection(prev.id)} style={{background:"rgba(160,200,220,0.05)",border:"1px solid rgba(160,200,220,0.1)",borderRadius:10,padding:"8px 18px",color:"rgba(232,238,240,0.45)",fontSize:11.5,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>← {prev.short}</button>:<div/>}
            {next?<button onClick={()=>setSection(next.id)} style={{background:`${C.teal}18`,border:`1px solid ${C.teal}40`,borderRadius:10,padding:"8px 18px",color:C.teal,fontSize:11.5,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>{next.short} →</button>:<div/>}
          </div>
          <div style={{textAlign:"center",fontSize:10,color:"rgba(232,238,240,0.16)",fontFamily:"'DM Mono',monospace",marginTop:28,lineHeight:1.6}}>
            Educational resource for doulas and birth workers. This guide does not provide clinical training, medical advice, or licensure.<br/>
            Doulas do not diagnose, interpret clinical data independently, or direct medical care. Always defer to licensed providers.
          </div>
        </div>
      </div>
    </div>
  );
}
