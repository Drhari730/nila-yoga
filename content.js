const refs={
who:['WHO · Physical activity for adults','https://www.who.int/europe/news-room/fact-sheets/item/physical-activity'],
yoga:['NCCIH · Yoga effectiveness and safety','https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety'],
nhs:['NHS · Sitting exercises and chair setup','https://www.nhs.uk/live-well/exercise/sitting-exercises/'],
dia:['NIDDK · Activity, glucose monitoring and medication','https://www.niddk.nih.gov/health-information/diabetes/overview/healthy-living-with-diabetes'],
foot:['CDC · Foot care in diabetes','https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html'],
dr:['Type 2 diabetes · 2026 review of 28 randomised trials','https://pubmed.ncbi.nlm.nih.gov/42643642/'],
bp:['American Heart Association · Physical activity and blood pressure','https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/'],
br:['Hypertension · Geiger and colleagues, 2025 systematic review','https://pubmed.ncbi.nlm.nih.gov/40367243/'],
joint:['CDC · Physical activity and arthritis','https://www.cdc.gov/arthritis/prevention/'],
back:['WHO · Care for chronic primary low back pain','https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain'],
red:['Cambridge University Hospitals · Back pain warning signs','https://www.cuh.nhs.uk/patient-information/back-pain/'],
stop:['Cambridge University Hospitals · Exercise safety','https://www.cuh.nhs.uk/patient-information/cardiac-rehabilitation-home-exercise-guidelines/']}
const lessons=[
['Ankle bends','Goolf Naman','0:56','Sit on the floor with legs extended and hands supporting you behind the hips. Draw both feet towards you as you inhale. Point them away as you exhale.','Keep the range small. Skip if the ankle hurts or floor sitting is difficult.','Pages 25–26 · Three rounds shown instead of ten.'],
['Natural breathing','Breath awareness','0:58','Sit with support or lie comfortably. Notice how the air feels as it enters and leaves your nose. Let the breath set its own pace.','You can keep your eyes open. If watching the breath feels uncomfortable, listen to the room instead.','Page 372 · Shortened observation practice.'],
['Triangle pose','Trikonasana','1:11','Stand with space on both sides. Turn the reaching foot out. Inhale as the arms rise. Exhale into a side bend, keeping your chest facing forward. Return slowly on an inhale. Repeat on the other side.','Skip this version if you have a back condition, balance problems or pain. The hand can stop above the ankle. Avoid pressure on the knee.','Pages 152–155 · Variation 1, one round. The video uses ordinary breathing during the pause and a shorter reach.']]
const sounds=['Morning strings','Soft tide','Evening bells','Voice only']
const steps={
settle:['Find your seat','Choose a sturdy chair without wheels. Rest both feet on the floor and your hands on your thighs. Let your shoulders drop.'],
breath:['Natural breathing','Notice a few easy breaths. Let them come and go without counting, deepening or holding them. Rest whenever you like.'],
ankle:['Ankle bends','Sit with legs extended if comfortable. Gently draw the feet back, then point them away. Take three easy rounds and rest.'],
chair:['Seated ankle movement','Keep one foot planted. Lift the other just clear of the floor, toes up and then gently away. Lower and switch. Try three each side with pauses.'],
hands:['Hand opening','Rest your forearms on your thighs. Open the fingers gently and close them loosely. Try five times, then pause.'],
elbows:['Elbow bends','With palms up and elbows comfortably low, bend your elbows and bring your hands towards your shoulders. Slowly extend. Try three to five repetitions, then rest.'],
tri:['Triangle pose · optional','Use the standing lesson for one round covering both sides. Stop short of strain. If you have a back condition or feel unsteady, stay seated and try opening and closing your hands gently instead.'],
rest:['Quiet finish','Sit comfortably with hands supported. Notice how you feel. Take your time before standing.']}
const plans={
daily:['Everyday yoga','A gentle start for adults who want a short, repeatable routine.','Allow room to extend your arms. If floor sitting is difficult, use a sturdy chair and move one ankle at a time.','Try one session on a day that suits you. Repeat on comfortable days. For a six-minute seated version, leave out Triangle.','This is a general mobility and relaxation sequence. The minute counts include setup, transitions and rests.',[['breath',1],['ankle',2],['elbows',1],['tri',2],['rest',2]],['who','yoga','nhs'],[1,0,2]],
diabetes:['Type 2 diabetes','A chair-based movement break for adults whose care team has cleared gentle activity.','If you use insulin or a sulfonylurea, ask about glucose checks before, during and after activity. Keep fast-acting carbohydrate nearby. If glucose is low or you feel shaky or confused, stop and follow your low-glucose plan. Check feet for sores. Ask for individual guidance with neuropathy, foot wounds or eye complications.','Try this as a short break on a day you feel well. Discuss frequency with your diabetes team. Continue your prescribed medication, glucose monitoring and activity plan.','A 2026 review of 28 trials found possible improvements in HbA1c and fasting glucose, with low certainty. It studied different yoga programmes. This particular chair sequence has not been tested for glucose control.',[['settle',1],['hands',1],['chair',2],['elbows',2],['breath',2],['rest',2]],['dia','foot','dr','nhs'],[1]],
pressure:['High blood pressure','A quiet seated option for adults with controlled hypertension and clearance for light activity.','If your blood pressure is uncontrolled, or you have been told to limit exertion, ask your clinician before starting. Keep breathing throughout. Skip breath holds, forceful breathing, straining and inverted positions.','Use short, comfortable sessions within your existing care plan. Ask your clinician about your activity limits. Continue prescribed treatment and monitoring.','A 2025 review found possible reductions in blood pressure compared with waiting-list controls. Certainty was very low. The time below is an example for learning the movements.',[['settle',1],['hands',1],['chair',2],['breath',2],['rest',2]],['bp','br','yoga','nhs'],[1]],
arthritis:['Joint stiffness & arthritis','A short chair practice to discuss with a physiotherapist if you have arthritis.','Choose only joints that feel comfortable moving. Skip painful movements. New swelling, heat or a significant flare calls for advice from your care team.','Start with a few movements. If symptoms worsen, stop and discuss a different range or activity.','The CDC supports starting with small amounts of joint-friendly activity. This sample has no established effect on a particular type of arthritis.',[['settle',1],['hands',1],['chair',1],['elbows',1],['rest',1]],['joint','nhs'],[1]],
back:['Persistent low back pain','A supported breathing break for adults already assessed for chronic primary low back pain.','New loss of bladder or bowel control, numbness around the genitals or new weakness in both legs needs emergency assessment. Skip Triangle and ask a physiotherapist to guide movement selection.','Use this only as a comfortable pause. A personalised movement programme should be agreed with your clinician.','WHO includes structured exercise in care for chronic primary low back pain. This breathing break alone is not a rehabilitation programme.',[['settle',1],['breath',2],['rest',1]],['back','red','yoga'],[1]]}
const safety='Stop for pain, dizziness or unusual breathlessness. Seek emergency help for chest pain, fainting or severe difficulty breathing.'
const weekly='For most adults, WHO recommends 150–300 minutes of moderate aerobic activity a week, or 75–150 minutes of vigorous activity, or an equivalent combination, plus strengthening on at least two days. These gentle sessions may not reach moderate intensity. Count them separately unless the activity meets that level.'
const keywords={
daily:'daily routine mat floor seated standing stretch ankle elbow triangle rest',
diabetes:'chair seated sitting blood sugar glucose ankle hand elbow',
pressure:'chair seated sitting hypertension bp heart ankle hand breathing',
arthritis:'chair seated sitting knee wrist finger ankle joint pain osteoarthritis rheumatoid',
back:'chair seated sitting spine lumbar backache breathing breath',
lesson0:'goolf naman foot feet mat floor seated',
lesson1:'breath pranayama relax calm seated lying',
lesson2:'trikonasana standing side stretch asana',
flow3:'chair seated',flow7:'chair seated',flow8:'chair seated'}
