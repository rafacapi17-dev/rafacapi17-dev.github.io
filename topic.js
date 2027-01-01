/* =====================================================================
   TEMA DEL DÍA
   ---------------------------------------------------------------------
   Este archivo lo actualiza cada noche el resumen de noticias: añade
   una entrada nueva AL PRINCIPIO de la lista. La web muestra la primera.
   Se guardan todas: forman el archivo de la web.
   Campos de la pregunta del día (opcionales): pregunta, opciones, correcta
   (número empezando en 0), explicacion, y sus versiones _en.
   ===================================================================== */
window.TOPIC_DIA = [
  {
    fecha: "2027-01-01",
    area: "Enfermería y cuidados",
    area_en: "Nursing and care",
    titulo: "Ver la UCI con gafas de realidad virtual antes de operarse del corazón ayuda a dormir mejor",
    titulo_en: "Touring the ICU in virtual reality before heart surgery helps patients sleep better",
    resumen: "En un hospital de Wenzhou (China), 194 adultos que iban a operarse del corazón recibieron la visita preoperatoria habitual o, además, una conversación guiada por enfermeras para expresar sus miedos y un recorrido por la UCI con gafas de realidad virtual. Tras pasar de la UCI a planta, el grupo de la intervención decía dormir mejor, tenía algo menos de ansiedad y puntuaba algo más en una prueba breve de memoria y atención. Es un ensayo aleatorizado de un solo hospital, con medidas sobre todo autoinformadas y seguimiento de solo 48 horas, así que hacen falta estudios más amplios.",
    resumen_en: "At a hospital in Wenzhou (China), 194 adults due to have heart surgery received either the usual pre-operative visit or, in addition, a nurse-guided conversation to voice their fears plus a virtual reality tour of the ICU. After moving from the ICU to the ward, the intervention group reported sleeping better, had slightly less anxiety and scored slightly higher on a brief memory and attention test. It is a single-hospital randomised trial, with mostly self-reported measures and only 48 hours of follow-up, so larger studies are needed.",
    fuente: "Journal of Medical Internet Research (Yan, Li, Cai, Chen et al., First Affiliated Hospital of Wenzhou Medical University, China, ensayo aleatorizado de un centro, diciembre 2026)",
    url: "https://pubmed.ncbi.nlm.nih.gov/43258126/",
    pregunta: "¿Qué añadieron las enfermeras a la visita habitual antes de la operación de corazón?",
    pregunta_en: "What did nurses add to the usual visit before heart surgery?",
    opciones: ["Un somnífero suave la noche anterior","Una charla para expresar miedos y un recorrido virtual por la UCI","Música relajante durante la estancia en la UCI","Un vídeo informativo sobre la cirugía"],
    opciones_en: ["A mild sleeping pill the night before","A talk to voice fears and a virtual tour of the ICU","Relaxing music during the ICU stay","An information video about the surgery"],
    correcta: 1,
    explicacion: "La intervención combinaba una conversación guiada por enfermeras para compartir preocupaciones y un recorrido por la UCI con gafas de realidad virtual; quienes la recibieron dijeron dormir mejor. Es un solo hospital y un seguimiento muy corto, así que debe confirmarse.",
    explicacion_en: "The intervention combined a nurse-guided conversation to share worries with a virtual reality tour of the ICU; those who received it reported sleeping better. It was a single hospital with very short follow-up, so it needs confirming."
  },
  {
    fecha: "2026-12-31",
    area: "Pediatría",
    area_en: "Paediatrics",
    titulo: "La voz de mamá y las nanas ayudan a los bebés prematuros a estar más tranquilos",
    titulo_en: "Mum's voice and lullabies help premature babies stay calmer in intensive care",
    resumen: "En una unidad de cuidados intensivos neonatales de Turquía, 90 bebés prematuros escucharon cada día, durante cinco días, una grabación de la voz de su madre, una nana o nada. Los dos grupos que escucharon sonidos mostraron menos signos de estrés y un sueño mejor organizado, y al quinto día tenían algo más de oxígeno en sangre; el pulso y la respiración no cambiaron. Es un ensayo pequeño de un solo hospital, pero apunta a una medida barata y sencilla que merece estudiarse más.",
    resumen_en: "In a neonatal intensive care unit in Turkey, 90 premature babies listened each day, for five days, to a recording of their mother's voice, a lullaby or nothing. Both groups that heard sounds showed fewer signs of stress and better-organised sleep, and by day five had slightly higher blood oxygen; heart rate and breathing did not change. It is a small, single-hospital trial, but it points to a cheap and simple measure that deserves more study.",
    fuente: "Nigerian Journal of Clinical Practice (Eryuruk, Bayat, Basdas, Turquía, ensayo aleatorizado de tres grupos, diciembre 2026)",
    url: "https://pubmed.ncbi.nlm.nih.gov/43244998/",
    pregunta: "¿Qué NO cambió en los bebés que escucharon la voz de su madre o una nana?",
    pregunta_en: "What did NOT change in babies who heard their mother's voice or a lullaby?",
    opciones: ["Las señales de estrés","La organización del sueño","El oxígeno en sangre al quinto día","El pulso y la respiración"],
    opciones_en: ["Signs of stress","Sleep organisation","Blood oxygen on day five","Heart rate and breathing"],
    correcta: 3,
    explicacion: "El pulso y la frecuencia respiratoria fueron similares en todos los grupos; mejoraron el estrés, el sueño y, al quinto día, el oxígeno. Al ser un estudio pequeño de un solo hospital, hacen falta más ensayos para confirmarlo.",
    explicacion_en: "Heart rate and breathing rate were similar in all groups; stress, sleep and, by day five, oxygen improved. As it is a small, single-hospital study, more trials are needed to confirm it."
  },
  {
    fecha: "2026-12-30",
    area: "Ejercicio y prevención",
    area_en: "Exercise and prevention",
    titulo: "Animar a moverse por carta y teléfono no bastó para evitar infartos en mujeres mayores",
    titulo_en: "Encouraging exercise by mail and phone was not enough to prevent heart attacks in older women",
    resumen: "Un gran ensayo en Estados Unidos con 49.331 mujeres de casi 80 años de media comparó un programa a distancia (boletines, llamadas automáticas y guías de ejercicio para casa) con no recibir nada, y las siguió unos 9 años. Las participantes se movieron solo un poco más (alrededor de un 4%, según ellas mismas) y no tuvieron menos infartos, ictus ni muertes cardiovasculares, aunque sí algo menos de caídas. Los autores creen que el empujón fue demasiado suave: no significa que el ejercicio no sirva, sino que hacen falta programas más intensos y personalizados.",
    resumen_en: "A large US trial with 49,331 women averaging almost 80 years old compared a remote programme (newsletters, automated calls and home exercise guides) with no programme, following them for about 9 years. Participants moved only slightly more (around 4%, by their own report) and had no fewer heart attacks, strokes or cardiovascular deaths, although they had somewhat fewer falls. The authors think the nudge was too gentle: it does not mean exercise is useless, but that more intensive, personalised programmes are needed.",
    fuente: "JAMA Cardiology (ensayo WHISH, Stanford, UC San Diego y Fred Hutch, diciembre 2026)",
    url: "https://www.eurekalert.org/news-releases/1156374",
    pregunta: "¿Por qué creen los autores que el programa no redujo los infartos?",
    pregunta_en: "Why do the authors think the programme did not reduce heart attacks?",
    opciones: ["Porque el ejercicio no protege el corazón","Porque las mujeres eran demasiado jóvenes","Porque el aumento de actividad fue muy pequeño","Porque el estudio duró solo un mes"],
    opciones_en: ["Because exercise does not protect the heart","Because the women were too young","Because the increase in activity was very small","Because the study lasted only one month"],
    correcta: 2,
    explicacion: "Las participantes solo aumentaron su actividad en torno a un 4%, y medida con cuestionarios. Los autores creen que un programa tan ligero no basta y que harían falta intervenciones más intensas y personalizadas; no es una prueba de que el ejercicio no sirva.",
    explicacion_en: "Participants increased their activity by only about 4%, measured by questionnaires. The authors think such a light programme is not enough and that more intensive, personalised interventions are needed; it is not proof that exercise does not work."
  },
  {
    fecha: "2026-12-29",
    area: "Salud digital",
    area_en: "Digital health",
    titulo: "Tu pulsera de pasos podría avisar de la artrosis de rodilla meses antes del diagnóstico",
    titulo_en: "Your step tracker could flag knee osteoarthritis months before diagnosis",
    resumen: "La Cleveland Clinic cruzó los datos de pulseras y relojes de actividad de 3.394 personas con sus historias clínicas. Entre quienes acabaron diagnosticados de artrosis de rodilla, el 41,6% había bajado al menos 1.000 pasos diarios, frente al 30,2% del resto, y esa caída se asoció a un 70% más de probabilidad de tener artrosis; la diferencia ya se veía unos tres meses antes del diagnóstico. Es un estudio observacional: los pasos por sí solos no sirven para diagnosticar, pero podrían ayudar a detectar el problema antes.",
    resumen_en: "Cleveland Clinic linked activity-tracker data from 3,394 people to their medical records. Among those later diagnosed with knee osteoarthritis, 41.6% had dropped at least 1,000 daily steps, compared with 30.2% of everyone else, and that drop was associated with 70% higher odds of having osteoarthritis; the difference was already visible about three months before diagnosis. It is an observational study: step counts alone cannot diagnose the condition, but they could help spot it earlier.",
    fuente: "Arthritis Care & Research (Cleveland Clinic, estudio observacional con datos de wearables e historias clínicas, diciembre 2026)",
    url: "https://newsroom.clevelandclinic.org/2026/12/17/cleveland-clinic-study-finds-decline-in-daily-steps-may-signal-knee-osteoarthritis-months-before-clinical-diagnosis",
    pregunta: "¿Qué señal se asoció a la artrosis de rodilla meses antes del diagnóstico?",
    pregunta_en: "Which signal was linked to knee osteoarthritis months before diagnosis?",
    opciones: ["Una caída de al menos 1.000 pasos al día","Un aumento de la frecuencia cardiaca en reposo","Dormir más de 9 horas cada noche","Ganar peso de forma brusca"],
    opciones_en: ["A drop of at least 1,000 steps a day","A rise in resting heart rate","Sleeping more than 9 hours a night","Sudden weight gain"],
    correcta: 0,
    explicacion: "Bajar al menos 1.000 pasos diarios fue más frecuente en quienes luego tuvieron artrosis y ya se notaba unos tres meses antes. Al ser un estudio observacional, es una pista útil, no una prueba diagnóstica.",
    explicacion_en: "Dropping at least 1,000 daily steps was more common in people later diagnosed with osteoarthritis and was visible about three months earlier. Since this is an observational study, it is a useful clue, not a diagnostic test."
  },
  {
    fecha: "2026-12-28",
    area: "Oncología",
    area_en: "Oncology",
    titulo: "Hacer pesas durante la quimioterapia del linfoma ayuda a mantener la fuerza de las piernas",
    titulo_en: "Lifting weights during lymphoma chemotherapy helps keep the legs strong",
    resumen: "Un hospital de Copenhague repartió al azar a 42 personas con linfoma que empezaban quimioterapia: unas hicieron entrenamiento de fuerza supervisado en grupo tres veces por semana durante 16 semanas y otras siguieron la atención habitual. El ejercicio no aumentó la masa muscular de brazos y piernas, pero sí la fuerza para estirar la rodilla y el número de veces que se levantaban de una silla en 30 segundos (unas 3 más). Es un ensayo pequeño de un solo centro, así que los resultados deben confirmarse en estudios más grandes.",
    resumen_en: "A Copenhagen hospital randomly assigned 42 people with lymphoma starting chemotherapy to either supervised group strength training three times a week for 16 weeks or usual care. Exercise did not increase arm and leg muscle mass, but it did improve knee-straightening strength and the number of times people could stand up from a chair in 30 seconds (about 3 more). It is a small single-centre trial, so the results need to be confirmed in larger studies.",
    fuente: "Supportive Care in Cancer (Grønset, Jarden, Hutchings et al., Rigshospitalet, Copenhague, ensayo aleatorizado STAY STRONG, diciembre 2026)",
    url: "https://doi.org/10.1007/s00520-026-11559-0",
    pregunta: "¿Qué mejoró en quienes hicieron pesas durante la quimioterapia?",
    pregunta_en: "What improved in people who lifted weights during chemotherapy?",
    opciones: ["La masa muscular de brazos y piernas","Nada, todo siguió igual","La fuerza de las piernas y levantarse de la silla","Solo el peso corporal"],
    opciones_en: ["Arm and leg muscle mass","Nothing, everything stayed the same","Leg strength and standing up from a chair","Only body weight"],
    correcta: 2,
    explicacion: "La masa muscular no cambió más que con la atención habitual, pero sí mejoraron la fuerza de la rodilla y la prueba de levantarse de la silla. Es un ensayo pequeño, de 42 personas, que conviene confirmar.",
    explicacion_en: "Muscle mass did not change more than with usual care, but knee strength and the chair-stand test did improve. It is a small trial of 42 people that needs confirming."
  },
  {
    fecha: "2026-12-27",
    area: "Rehabilitación cardiaca",
    area_en: "Cardiac rehabilitation",
    titulo: "Personas en diálisis que hacen rehabilitación cardiaca tras un ingreso viven más",
    titulo_en: "People on dialysis who do cardiac rehab after a hospital stay live longer",
    resumen: "Un estudio francés revisó los datos de casi 19.000 personas en diálisis ingresadas por problemas del corazón entre 2009 y 2023. Solo un 6% empezó rehabilitación cardiaca (ejercicio supervisado y educación) en los 3 meses siguientes, y en ellas el riesgo de morir en 5 años fue cerca de un 23% menor y el de nuevos infartos o ictus un 24% menor. Es un estudio observacional con registros nacionales: los que hicieron rehabilitación eran más jóvenes y estaban más sanos, y aunque se ajustó por ello, no prueba causa-efecto.",
    resumen_en: "A French study reviewed data on almost 19,000 people on dialysis admitted for heart problems between 2009 and 2023. Only 6% started cardiac rehabilitation (supervised exercise and education) within the next 3 months, and in them the risk of dying within 5 years was about 23% lower and the risk of new heart attacks or strokes 24% lower. It is an observational study using national records: those who did rehab were younger and healthier, and although this was adjusted for, it does not prove cause and effect.",
    fuente: "Clinical Journal of the American Society of Nephrology (Roueff, Flahault et al., Hôpital Européen Georges Pompidou y CHRU de Nancy, Francia, emulación de ensayo con registros nacionales, diciembre 2026)",
    url: "https://doi.org/10.2215/CJN.0000001293",
    pregunta: "¿Cuántas de las personas en diálisis empezaron rehabilitación cardiaca tras su ingreso?",
    pregunta_en: "How many of the people on dialysis started cardiac rehab after their hospital stay?",
    opciones: ["Casi todas","Muy pocas, alrededor del 6%","Más o menos la mitad","Ninguna, estaba prohibida"],
    opciones_en: ["Almost all of them","Very few, about 6%","Roughly half","None, it was not allowed"],
    correcta: 1,
    explicacion: "Solo un 6% empezó rehabilitación cardiaca en los 3 meses siguientes, aunque se asoció a vivir más. Al ser un estudio observacional, no demuestra por sí solo que la rehabilitación sea la causa.",
    explicacion_en: "Only 6% started cardiac rehab within 3 months, even though it was linked to living longer. Because the study is observational, it does not prove on its own that rehab is the cause."
  },
  {
    fecha: "2026-12-26",
    area: "Neurorrehabilitación",
    area_en: "Neurorehabilitation",
    titulo: "Hacer ejercicio no empeora la esclerosis múltiple y se asocia a menos brotes",
    titulo_en: "Exercise does not worsen multiple sclerosis and is linked to fewer relapses",
    resumen: "Investigadores de Dinamarca y Alemania reunieron 87 ensayos con 5.022 personas con esclerosis múltiple en los que unas hacían programas de ejercicio y otras no. Tuvieron un brote de la enfermedad cerca del 5% de quienes hacían ejercicio frente a casi el 7% de quienes no, un riesgo un 27% menor. Los programas duraban unas 12 semanas y hubo pocos brotes en total, así que la conclusión firme es que el ejercicio es seguro; que proteja de los brotes aún hay que confirmarlo con estudios más largos.",
    resumen_en: "Researchers from Denmark and Germany pooled 87 trials with 5,022 people with multiple sclerosis in which some followed exercise programmes and others did not. About 5% of those who exercised had a relapse versus almost 7% of those who did not, a 27% lower risk. Programmes lasted about 12 weeks and there were few relapses overall, so the firm conclusion is that exercise is safe; whether it protects against relapses still needs confirming in longer studies.",
    fuente: "Journal of Neurology, Neurosurgery & Psychiatry (Krause, Dalgas et al., Universidad de Aarhus y Hospital Universitario de Hamburgo-Eppendorf, revisión sistemática y metaanálisis de 87 ensayos, diciembre 2026)",
    url: "https://doi.org/10.1136/jnnp-2026-339626",
    pregunta: "¿Qué pasó con los brotes en las personas con esclerosis múltiple que hacían ejercicio?",
    pregunta_en: "What happened to relapses in people with multiple sclerosis who exercised?",
    opciones: ["Tuvieron el doble de brotes","Dejaron de tener brotes por completo","No hubo ninguna diferencia","Tuvieron algo menos de brotes"],
    opciones_en: ["They had twice as many relapses","They stopped having relapses altogether","There was no difference at all","They had somewhat fewer relapses"],
    correcta: 3,
    explicacion: "Sufrieron un brote cerca del 5% de quienes hacían ejercicio frente a casi el 7% de quienes no (un 27% menos de riesgo). Como los programas eran cortos y hubo pocos brotes, el hallazgo debe confirmarse.",
    explicacion_en: "About 5% of those who exercised had a relapse versus almost 7% of those who did not (27% lower risk). As programmes were short and relapses were few, the finding needs confirming."
  },
  {
    fecha: "2026-12-25",
    area: "Metabólica y obesidad",
    area_en: "Metabolism and obesity",
    titulo: "Pausas de un minuto para moverse: más personas con diabetes tipo 2 alcanzan sus objetivos",
    titulo_en: "One-minute movement breaks: more people with type 2 diabetes reach their health targets",
    resumen: "En Canadá, 69 adultos con diabetes tipo 2 y poco activos usaron durante 12 semanas una app que les recordaba hacer cuatro pausas de un minuto al día: unos con sentadillas y ejercicios de escalón intensos y otros con estiramientos suaves. Al final, en ambos grupos más personas tenían el azúcar (HbA1c) y la tensión arterial dentro de los objetivos, sin diferencias entre la versión intensa y la suave, y el colesterol no cambió. Es un análisis secundario sin un grupo que no hiciera pausas, así que no demuestra que el efecto se deba solo a ellas.",
    resumen_en: "In Canada, 69 inactive adults with type 2 diabetes used an app for 12 weeks that reminded them to take four one-minute movement breaks a day: some did vigorous squats and step drills, others gentle stretching. By the end, more people in both groups had their blood sugar (HbA1c) and blood pressure within target, with no difference between the vigorous and gentle versions, while cholesterol did not change. It is a secondary analysis with no group that skipped the breaks, so it cannot show the effect is due to the breaks alone.",
    fuente: "Translational Exercise Biomedicine (Marcotte-Chénard, Little et al., ensayo aleatorizado canadiense, análisis secundario, noviembre 2026)",
    url: "https://doi.org/10.1515/teb-2026-0036",
    pregunta: "¿Qué diferencia hubo entre las pausas intensas y las suaves?",
    pregunta_en: "What difference was there between the vigorous and the gentle breaks?",
    opciones: ["Ninguna clara: ambos grupos mejoraron parecido","Solo las intensas bajaron el azúcar","Solo las suaves bajaron la tensión","Las intensas bajaron mucho el colesterol"],
    opciones_en: ["No clear difference: both groups improved similarly","Only vigorous breaks lowered blood sugar","Only gentle breaks lowered blood pressure","Vigorous breaks sharply lowered cholesterol"],
    correcta: 0,
    explicacion: "No se detectaron diferencias entre la versión intensa y la suave; en ambas más personas alcanzaron los objetivos de azúcar y tensión. Como no hubo un grupo sin pausas, el resultado es preliminar.",
    explicacion_en: "No differences were detected between the vigorous and gentle versions; in both, more people reached their blood sugar and blood pressure targets. As there was no group without breaks, the result is preliminary."
  },
  {
    fecha: "2026-12-24",
    area: "Rehabilitación respiratoria",
    area_en: "Respiratory rehabilitation",
    titulo: "Entrenar la respiración al operarse de cáncer de pulmón reduce las complicaciones",
    titulo_en: "Breathing training around lung cancer surgery cuts complications at three months",
    resumen: "En un hospital de Qingdao (China), 104 personas que iban a operarse de cáncer de pulmón se repartieron al azar: la mitad recibió la atención habitual y la otra mitad un programa de rehabilitación respiratoria (una clase antes de la cirugía, ejercicios guiados dos veces al día en el hospital y tres meses de ejercicios en casa con llamadas de seguimiento). A los tres meses, el grupo del programa tenía músculos respiratorios más fuertes, caminaba más en 6 minutos y había sufrido menos complicaciones (25% frente a 44%). Es un ensayo de un solo hospital y la capacidad pulmonar, su medida principal, mejoró algo pero sin una diferencia concluyente al ajustar los datos, así que hacen falta estudios más grandes.",
    resumen_en: "At a hospital in Qingdao (China), 104 people scheduled for lung cancer surgery were randomly split: half received usual care and half a breathing rehabilitation programme (one class before surgery, supervised exercises twice a day in hospital and three months of home exercises with follow-up calls). At three months, the programme group had stronger breathing muscles, walked further in 6 minutes and had fewer complications (25% vs 44%). It is a single-hospital trial and lung capacity, its main outcome, improved somewhat but without a conclusive difference after adjusting the data, so larger studies are needed.",
    fuente: "Archives of Physical Medicine and Rehabilitation (Wang, Qu, Chen, Sun et al., Qingdao Municipal Hospital, China, ensayo aleatorizado de un centro, diciembre 2026)",
    url: "https://doi.org/10.1016/j.apmr.2026.11.015",
    pregunta: "¿Qué ocurrió a los tres meses en quienes siguieron el programa de rehabilitación respiratoria?",
    pregunta_en: "What happened at three months in those who followed the breathing rehabilitation programme?",
    opciones: ["Salieron del hospital una semana antes","Necesitaron una cirugía más corta","Tuvieron menos complicaciones","Dejaron de necesitar quimioterapia"],
    opciones_en: ["They left hospital a week earlier","They needed shorter surgery","They had fewer complications","They no longer needed chemotherapy"],
    correcta: 2,
    explicacion: "A los tres meses sufrieron complicaciones el 25% del grupo del programa frente al 44% del grupo con atención habitual; la estancia en el hospital no cambió. Es un solo ensayo de un hospital, así que conviene confirmarlo.",
    explicacion_en: "At three months, 25% of the programme group had complications versus 44% with usual care; hospital stay did not change. It is a single trial at one hospital, so it needs confirming."
  },
  {
    fecha: "2026-12-23",
    area: "Geriatría y caídas",
    area_en: "Geriatrics and falls",
    titulo: "Perder músculo con la edad se asocia a tener peor forma física aeróbica",
    titulo_en: "Losing muscle with age is linked to poorer aerobic fitness",
    resumen: "Un equipo de la Universidad del Deporte de Shanghái reunió 7 estudios con 1.488 adultos y comparó a quienes tienen sarcopenia (pérdida de masa y fuerza muscular) con quienes no la tienen. Las personas con sarcopenia tenían de media una capacidad aeróbica máxima (el oxígeno que el cuerpo puede usar en un esfuerzo máximo) unos 3 ml/kg/min más baja. Son estudios observacionales, muy distintos entre sí y con certeza de la evidencia muy baja, así que muestran una asociación, no que una cosa cause la otra.",
    resumen_en: "A team from Shanghai University of Sport pooled 7 studies with 1,488 adults and compared people with sarcopenia (loss of muscle mass and strength) with those without it. People with sarcopenia had, on average, a peak aerobic capacity (the oxygen the body can use during maximal effort) about 3 ml/kg/min lower. The studies are observational, quite different from one another and the certainty of evidence is very low, so they show an association, not that one causes the other.",
    fuente: "Archives of Gerontology and Geriatrics (Cai, Xie et al., Shanghai University of Sport, China, revisión sistemática y metaanálisis de 7 estudios observacionales, diciembre 2026)",
    url: "https://doi.org/10.1016/j.archger.2026.106520",
    pregunta: "¿Qué encontró el estudio en las personas con sarcopenia?",
    pregunta_en: "What did the study find in people with sarcopenia?",
    opciones: ["Más grasa en el hígado","Menor capacidad aeróbica máxima","Mejor equilibrio que el resto","Más fuerza en las piernas"],
    opciones_en: ["More liver fat","Lower peak aerobic capacity","Better balance than others","More leg strength"],
    correcta: 1,
    explicacion: "Las personas con sarcopenia usaban de media unos 3 ml/kg/min menos de oxígeno en el esfuerzo máximo. Al ser estudios observacionales con evidencia de certeza muy baja, es una asociación y no prueba causa-efecto.",
    explicacion_en: "People with sarcopenia used on average about 3 ml/kg/min less oxygen at maximal effort. As the studies are observational with very low-certainty evidence, this is an association and does not prove cause and effect."
  },
  {
    fecha: "2026-12-22",
    area: "Salud de la mujer",
    area_en: "Women's health",
    titulo: "Seis semanas entrenando el suelo pélvico fortalecen a futbolistas profesionales",
    titulo_en: "Six weeks of pelvic floor training strengthen professional women footballers",
    resumen: "Un equipo de la Universidad Pablo de Olavide (Sevilla) probó con 20 futbolistas profesionales de la liga española, sin hijos, un programa supervisado de 6 semanas para entrenar el suelo pélvico (4 sesiones de 30 minutos a la semana), frente a no hacerlo. Las que entrenaron mejoraron mucho la fuerza y la función de esa musculatura y ganaron confianza para controlarla, sin efectos adversos. Es un estudio piloto con muy pocas jugadoras, así que hay que confirmarlo en ensayos más grandes.",
    resumen_en: "A team from Pablo de Olavide University (Seville, Spain) tested a supervised 6-week pelvic floor training programme (four 30-minute sessions a week) in 20 professional players from the Spanish league who had never given birth, compared with no training. Those who trained greatly improved the strength and function of these muscles and gained confidence in controlling them, with no adverse effects. It is a pilot study with very few players, so it needs confirming in larger trials.",
    fuente: "Journal of Strength and Conditioning Research (Sebastian-Rico, Ortega-Becerra et al., Universidad Pablo de Olavide, Sevilla, ensayo piloto aleatorizado, noviembre 2026)",
    url: "https://doi.org/10.1519/JSC.0000000000005729",
    pregunta: "¿Qué mejoró en las futbolistas que hicieron el entrenamiento del suelo pélvico?",
    pregunta_en: "What improved in the footballers who did the pelvic floor training?",
    opciones: ["La velocidad en el sprint","La altura del salto","Nada: igual que no entrenar","La fuerza del suelo pélvico y la confianza para controlarlo"],
    opciones_en: ["Their sprint speed","Their jump height","Nothing: the same as not training","Pelvic floor strength and confidence in controlling it"],
    correcta: 3,
    explicacion: "Las jugadoras que entrenaron ganaron fuerza y función en el suelo pélvico y más confianza para controlarlo. Es un piloto con solo 20 futbolistas, así que el resultado es prometedor pero preliminar.",
    explicacion_en: "The players who trained gained pelvic floor strength and function and more confidence in controlling it. It is a pilot with only 20 footballers, so the result is promising but preliminary."
  },
  {
    fecha: "2026-12-21",
    area: "Pediatría",
    area_en: "Paediatrics",
    titulo: "Saltar en minitrampolín mejora el equilibrio y la coordinación de niños y adolescentes",
    titulo_en: "Bouncing on a mini-trampoline improves balance and coordination in children and teens",
    resumen: "Un equipo de la Universidad Huanghai de Qingdao (China) reunió ensayos que probaban ejercicios de rebote, como saltar en minitrampolín, en niños y adolescentes. Quienes los hicieron mejoraron el equilibrio, y los niños con trastornos del neurodesarrollo (como autismo o problemas de coordinación) ganaron además capacidad de salto y coordinación. Los propios autores hablan de una mejora asociada: los efectos son muy grandes y suelen venir de ensayos pequeños, así que conviene tomarlos con cautela.",
    resumen_en: "A team from Qingdao Huanghai University (China) pooled trials testing rebound exercise, such as bouncing on a mini-trampoline, in children and teenagers. Those who did it improved their balance, and children with neurodevelopmental disorders (such as autism or coordination problems) also gained jumping ability and coordination. The authors themselves speak of an associated improvement: the effects are very large and tend to come from small trials, so they should be read with caution.",
    fuente: "Preventive Medicine Reports (Zhu, Zhao, Sun, Qingdao Huanghai University, China, metaanálisis de ensayos aleatorizados, diciembre 2026)",
    url: "https://doi.org/10.1016/j.pmedr.2026.103765",
    pregunta: "Según este metaanálisis, ¿en qué niños se vio la mejora más clara de salto y coordinación con el ejercicio en trampolín?",
    pregunta_en: "According to this meta-analysis, in which children was the clearest improvement in jumping and coordination seen with trampoline exercise?",
    opciones: ["En niños deportistas de competición","En bebés menores de un año","En niños con trastornos del neurodesarrollo","En ningún grupo: no mejoró nada"],
    opciones_en: ["In competitive young athletes","In babies under one year old","In children with neurodevelopmental disorders","In no group: nothing improved"],
    correcta: 2,
    explicacion: "Los niños con trastornos del neurodesarrollo mejoraron salto, coordinación y equilibrio; en los niños sanos se vio sobre todo mejor equilibrio. Son efectos grandes procedentes de ensayos probablemente pequeños, así que hacen falta estudios mayores.",
    explicacion_en: "Children with neurodevelopmental disorders improved jumping, coordination and balance; in healthy children the main gain was better balance. These are large effects from probably small trials, so bigger studies are needed."
  },
  {
    fecha: "2026-12-20",
    area: "Deporte y lesiones",
    area_en: "Sports and injuries",
    titulo: "Lesiones de isquiotibiales en el fútbol: ningún ejercicio preventivo ha probado ser el mejor",
    titulo_en: "Hamstring injuries in football: no preventive exercise has proven to be the best",
    resumen: "Un equipo chino juntó 17 ensayos que probaban programas de ejercicio para que los futbolistas no se lesionen la musculatura de la parte de atrás del muslo, como el ejercicio nórdico o el calentamiento FIFA 11+. Casi todos tendían a reducir las lesiones frente al entrenamiento habitual, pero ninguna diferencia fue lo bastante segura como para decir que funcionan o que uno sea mejor que otro. Los autores piden ensayos más grandes que comparen los programas directamente; no significa que haya que dejar de hacerlos.",
    resumen_en: "A Chinese team pooled 17 trials testing exercise programmes to stop footballers injuring the muscles at the back of the thigh, such as the Nordic hamstring exercise or the FIFA 11+ warm-up. Almost all tended to reduce injuries compared with usual training, but none of the differences was certain enough to say they work or that one beats another. The authors call for larger head-to-head trials; it does not mean players should stop doing them.",
    fuente: "Physical Therapy in Sport (Shen, Wang, Liu, Wei, Shenyang Sport University, China, revisión sistemática y metaanálisis en red bayesiano de 17 ensayos, diciembre 2026)",
    url: "https://doi.org/10.1016/j.ptsp.2026.102029",
    pregunta: "¿Qué concluye esta revisión sobre los programas de ejercicio para prevenir lesiones de isquiotibiales en futbolistas?",
    pregunta_en: "What does this review conclude about exercise programmes to prevent hamstring injuries in footballers?",
    opciones: ["El ejercicio nórdico elimina casi todas las lesiones","Ninguno ha demostrado con seguridad prevenirlas ni ser mejor que otro","El FIFA 11+ aumenta el riesgo de lesión","Estirar antes del partido es lo único que funciona"],
    opciones_en: ["The Nordic exercise prevents almost all injuries","None has been shown with certainty to prevent them or to beat another","FIFA 11+ increases injury risk","Stretching before the match is the only thing that works"],
    correcta: 1,
    explicacion: "La mayoría de programas apuntaban a menos lesiones, pero la incertidumbre era tan grande que no se puede afirmar un efecto claro ni un ganador. Faltan ensayos más grandes que los comparen cara a cara.",
    explicacion_en: "Most programmes pointed towards fewer injuries, but uncertainty was so large that no clear effect or winner can be claimed. Larger head-to-head trials are needed."
  },
  {
    fecha: "2026-12-18",
    area: "Salud mental",
    area_en: "Mental health",
    titulo: "Hacer ejercicio por la tarde-noche no estropea el sueño y puede hacerlo algo más continuo",
    titulo_en: "Exercising in the evening does not ruin your sleep and may make it slightly more continuous",
    resumen: "Una revisión que reunió 22 estudios con adultos sanos analizó qué pasa con el sueño la misma noche tras una sesión de ejercicio por la tarde-noche. El sueño fue algo más eficiente y con menos fases de sueño muy ligero, sin cambios en las horas dormidas, en lo que se tarda en dormirse ni en cómo se percibe la calidad del sueño. Son efectos de una sola sesión en personas sanas y varían según la edad, el peso, el tipo e intensidad del ejercicio y el tiempo que pasa hasta acostarse, así que no se pueden aplicar sin más a quien tiene insomnio.",
    resumen_en: "A review pooling 22 studies in healthy adults looked at what happens to sleep the same night after a single evening exercise session. Sleep was slightly more efficient, with less time in very light sleep, and there were no changes in hours slept, time taken to fall asleep or perceived sleep quality. These are effects of one session in healthy people, and they varied with age, body weight, type and intensity of exercise and the time left before bed, so they cannot simply be applied to people with insomnia.",
    fuente: "Behavioral Sleep Medicine (Jiao, Bao, Li et al., Universidad Normal de Huaibei, China, revisión sistemática y metaanálisis de 22 estudios, diciembre 2026)",
    url: "https://doi.org/10.1080/15402002.2026.2775485",
    pregunta: "Según esta revisión, ¿qué le pasa al sueño de adultos sanos la noche en que hacen ejercicio por la tarde-noche?",
    pregunta_en: "According to this review, what happens to healthy adults' sleep on the night they exercise in the evening?",
    opciones: ["Tardan mucho más en dormirse","Duermen dos horas más","Se despiertan más veces por la noche","Es algo más eficiente y no empeora"],
    opciones_en: ["They take much longer to fall asleep","They sleep two hours longer","They wake up more often during the night","It is slightly more efficient and does not get worse"],
    correcta: 3,
    explicacion: "La eficiencia del sueño mejoró un poco y no empeoraron ni la duración ni el tiempo en dormirse ni la calidad percibida. Ojo: se estudió una sola sesión en personas sanas, no en personas con insomnio.",
    explicacion_en: "Sleep efficiency improved slightly and duration, time to fall asleep and perceived quality did not get worse. Note: only a single session in healthy people was studied, not people with insomnia."
  },
  {
    fecha: "2026-12-17",
    area: "Enfermería y cuidados",
    area_en: "Nursing and care",
    titulo: "Realidad virtual o ejercicios de respiración durante la diálisis mejoran la calidad de vida",
    titulo_en: "Virtual reality or breathing exercises during dialysis improve quality of life",
    resumen: "Un ensayo en cinco centros de hemodiálisis de Turquía con 138 pacientes probó, durante las sesiones de diálisis y a lo largo de tres semanas, gafas de realidad virtual o ejercicios de respiración guiados, frente a los cuidados habituales. Los dos grupos que hicieron algo mejoraron su calidad de vida física y psicológica, y el de realidad virtual destacó en varios aspectos y tuvo menos sequedad de boca, dolor en el pecho e irritabilidad la primera semana. Es un estudio corto, sin seguimiento a largo plazo y registrado después de hacerse, así que conviene confirmarlo.",
    resumen_en: "A trial in five haemodialysis centres in Turkey with 138 patients tested virtual reality headsets or guided breathing exercises during dialysis sessions for three weeks, compared with usual care. Both active groups improved their physical and psychological quality of life, and the virtual reality group stood out in several areas and had less dry mouth, chest pain and irritability in the first week. It is a short study with no long-term follow-up and was registered after it was carried out, so it needs confirming.",
    fuente: "Nursing & Health Sciences (Bulut, Erol, Ustundag, Universidad de Trakya y Hospital de Kırklareli, Turquía, ensayo aleatorizado de tres brazos, diciembre 2026)",
    url: "https://doi.org/10.1111/nhs.70461",
    pregunta: "¿Qué se ofreció a los pacientes durante las sesiones de diálisis en este ensayo?",
    pregunta_en: "What were patients offered during their dialysis sessions in this trial?",
    opciones: ["Realidad virtual o ejercicios de respiración","Pedalear en bicicleta estática","Un nuevo fármaco para el picor","Música en directo"],
    opciones_en: ["Virtual reality or breathing exercises","Pedalling on a stationary bike","A new drug for itching","Live music"],
    correcta: 0,
    explicacion: "Se compararon gafas de realidad virtual y ejercicios de respiración con los cuidados habituales; ambos mejoraron la calidad de vida y la realidad virtual alivió algunos síntomas. El estudio duró solo tres semanas, así que hacen falta más pruebas.",
    explicacion_en: "Virtual reality headsets and breathing exercises were compared with usual care; both improved quality of life and virtual reality eased some symptoms. The study lasted only three weeks, so more evidence is needed."
  },
  {
    fecha: "2026-12-16",
    area: "Neurorrehabilitación",
    area_en: "Neurorehabilitation",
    titulo: "Pequeños premios y ánimo de las enfermeras motivan a rehabilitar el brazo tras un ictus",
    titulo_en: "Small rewards and nurses' encouragement motivate arm rehab after a stroke",
    resumen: "Un ensayo en un hospital de rehabilitación de Shanghái con 81 personas ingresadas tras un ictus añadió durante dos semanas pequeños premios materiales y elogios de las enfermeras a la práctica extra con el brazo afectado. Frente a los cuidados habituales, quienes recibían premios (fijos o ligados a la dificultad de la tarea) estaban más motivados y participaban más en la rehabilitación, y la diferencia seguía a las cuatro semanas. En cambio, la recuperación del movimiento del brazo no fue claramente mejor; es un estudio pequeño, de un solo centro y con seguimiento corto, así que es preliminar.",
    resumen_en: "A trial in a rehabilitation hospital in Shanghai with 81 inpatients after a stroke added small tangible rewards and praise from nurses to extra practice with the affected arm for two weeks. Compared with usual care, those who received rewards (fixed or linked to task difficulty) were more motivated and took part more in rehabilitation, and the difference was still there at four weeks. However, recovery of arm movement was not clearly better; it is a small, single-centre study with short follow-up, so it is preliminary.",
    fuente: "Journal of Multidisciplinary Healthcare (Xia, Zhou, Li et al., ensayo aleatorizado de tres brazos, Shanghái, noviembre 2026)",
    url: "https://doi.org/10.2147/JMDH.S655418",
    pregunta: "¿Qué mejoraron claramente los premios y el ánimo de las enfermeras tras el ictus?",
    pregunta_en: "What did the rewards and nurses' encouragement clearly improve after stroke?",
    opciones: ["La fuerza de la pierna","El riesgo de otro ictus","La motivación y la participación en la rehabilitación","La recuperación completa del brazo"],
    opciones_en: ["Leg strength","The risk of another stroke","Motivation and participation in rehabilitation","Full recovery of the arm"],
    correcta: 2,
    explicacion: "Los pacientes con premios estaban más motivados y participaban más, pero la mejora del movimiento del brazo no fue claramente superior. Es un ensayo pequeño y de un solo hospital, así que hay que confirmarlo.",
    explicacion_en: "Patients who received rewards were more motivated and took part more, but arm movement did not improve clearly more. It is a small single-hospital trial, so it needs confirming."
  },
  {
    fecha: "2026-12-15",
    area: "Salud digital",
    area_en: "Digital health",
    titulo: "Lo que cuenta tu pulsera: más pasos y menos horas sentado, menos enfermedades",
    titulo_en: "What your wristband reveals: more steps and less sitting, fewer diseases",
    resumen: "Un estudio con datos de pulseras Fitbit de unos 50.000 adultos de EE. UU. (programa All of Us), cruzados con sus historias clínicas, encontró que quienes daban más pasos tenían menos riesgo de obesidad, apnea del sueño y otros problemas, y quienes pasaban más tiempo sentados, más riesgo de obesidad, hígado graso o hipertensión. El beneficio de los pasos dejaba de crecer hacia los 9.000-10.000 diarios para el corazón y los 11.000-12.000 para enfermedades neurológicas. Es un estudio observacional: muestra asociaciones, no prueba causa-efecto, y los participantes no representan a toda la población.",
    resumen_en: "A study using Fitbit data from about 50,000 US adults (All of Us programme), linked to their medical records, found that people who took more steps had a lower risk of obesity, sleep apnoea and other problems, while those who spent more time sitting had a higher risk of obesity, fatty liver or high blood pressure. The benefit of steps levelled off at around 9,000-10,000 a day for the heart and 11,000-12,000 for neurological conditions. It is an observational study: it shows associations, does not prove cause and effect, and participants do not represent the whole population.",
    fuente: "npj Digital Public Health (Nargesi, Maddah et al., Broad Institute y otros centros de EE. UU., estudio de cohorte con datos del programa All of Us, diciembre 2026)",
    url: "https://doi.org/10.1038/s44482-026-00053-3",
    pregunta: "¿Hacia cuántos pasos diarios dejaba de aumentar el beneficio para el corazón?",
    pregunta_en: "At around how many daily steps did the heart benefit stop increasing?",
    opciones: ["Unos 3.000","Unos 9.000-10.000","Unos 20.000","No había ningún límite"],
    opciones_en: ["About 3,000","About 9,000-10,000","About 20,000","There was no limit"],
    correcta: 1,
    explicacion: "Para las enfermedades cardiovasculares, la asociación protectora de los pasos se estabilizaba hacia los 9.000-10.000 diarios. Al ser un estudio observacional, indica asociación, no causa-efecto.",
    explicacion_en: "For cardiovascular disease, the protective association of steps levelled off at around 9,000-10,000 a day. As an observational study, it shows association, not cause and effect."
  },
  {
    fecha: "2026-12-14",
    area: "Rehabilitación cardiaca",
    area_en: "Cardiac rehabilitation",
    titulo: "Yoga como rehabilitación cardiaca: más calidad de vida en la insuficiencia cardiaca",
    titulo_en: "Yoga as cardiac rehab: better quality of life for people with heart failure",
    resumen: "Un gran ensayo en 16 hospitales de la India con casi 3.500 personas con insuficiencia cardiaca comparó la atención habitual reforzada con un programa de rehabilitación basado en yoga: educación, apoyo para cambiar hábitos y 20 sesiones supervisadas en tres meses, presenciales, por vídeo y en casa. Quienes hicieron yoga mejoraron su calidad de vida y caminaron unos 25 metros más en la prueba de 6 minutos, y la mejora se mantuvo hasta los dos años. Sin embargo, no redujo de forma significativa muertes, ingresos ni ictus, y no se sabe cuánto del beneficio se debe al yoga en sí y cuánto al mayor contacto con el equipo sanitario; los resultados se presentaron en un congreso y aún no están publicados en revista.",
    resumen_en: "A large trial in 16 hospitals in India with almost 3,500 people with heart failure compared enhanced usual care with a yoga-based rehabilitation programme: education, support to change habits and 20 supervised sessions over three months, in person, by video and at home. Those who did yoga improved their quality of life and walked about 25 metres more in the 6-minute walk test, and the improvement lasted up to two years. However, it did not significantly reduce deaths, hospital admissions or strokes, and it is unclear how much of the benefit comes from yoga itself and how much from more contact with the care team; the results were presented at a conference and are not yet published in a journal.",
    fuente: "Ensayo aleatorizado YOGA-CaRe HF (Chandrasekaran, Prabhakaran et al., Centre for Chronic Disease Control, Nueva Delhi), presentado en AHA Scientific Sessions, noviembre 2026; crónica en TCTMD",
    url: "https://tctmd.com/news/yoga-care-qol-and-functional-gains-seen-hfref-patients",
    pregunta: "¿Qué consiguió el programa de yoga en personas con insuficiencia cardiaca?",
    pregunta_en: "What did the yoga programme achieve in people with heart failure?",
    opciones: ["Redujo a la mitad las muertes","Curó la insuficiencia cardiaca","Permitió dejar la medicación","Mejoró su calidad de vida y lo que caminaban"],
    opciones_en: ["It halved deaths","It cured heart failure","It allowed people to stop their medication","It improved their quality of life and how far they walked"],
    correcta: 3,
    explicacion: "El yoga mejoró la calidad de vida y la distancia caminada en 6 minutos, pero no redujo de forma significativa muertes, ingresos ni ictus. Parte del beneficio podría venir del mayor contacto con el equipo sanitario.",
    explicacion_en: "Yoga improved quality of life and 6-minute walking distance, but did not significantly reduce deaths, hospital admissions or strokes. Part of the benefit could come from more contact with the care team."
  },
  {
    fecha: "2026-12-13",
    area: "Metabólica y obesidad",
    area_en: "Metabolism and obesity",
    titulo: "Hacer pesas mientras tomas fármacos para adelgazar ayuda a no perder músculo ni fuerza",
    titulo_en: "Lifting weights while on weight-loss drugs helps you keep muscle and strength",
    resumen:
      "Un ensayo en Australia con 120 adultos de 50 a 70 años con obesidad o sobrepeso tratados durante 40 semanas con tirzepatida, un fármaco de la familia de los análogos de GLP-1, comparó el fármaco solo con el fármaco más tres sesiones semanales de pesas supervisadas. " +
      "Ambos grupos perdieron unos 22 kilos, pero los que entrenaron perdieron alrededor de un 25 % menos de masa magra y ganaron en torno a un 10 % de fuerza, mientras que los que no entrenaron la perdieron en una proporción parecida. " +
      "La farmacéutica regaló el fármaco, aunque no participó en el diseño ni en el análisis; quedan por estudiar el papel de la dieta rica en proteínas y qué ocurre al dejar el tratamiento.",
    resumen_en:
      "A trial in Australia with 120 adults aged 50 to 70 with obesity or overweight, treated for 40 weeks with tirzepatide, a drug from the GLP-1 family, compared the drug alone with the drug plus three supervised weight-training sessions a week. " +
      "Both groups lost about 22 kilos, but those who trained lost around 25% less lean mass and gained roughly 10% in strength, while those who did not train lost a similar amount of strength. " +
      "The manufacturer donated the drug but had no role in the design or analysis; the role of a high-protein diet and what happens after stopping treatment still need study.",
    fuente: "Nature Medicine (ensayo aleatorizado T-REx, Green et al., University of Western Australia, noviembre 2026)",
    url: "https://www.nature.com/articles/s41591-026-04752-5",
    pregunta: "¿Qué cambió en quienes añadieron pesas al fármaco para adelgazar?",
    pregunta_en: "What changed in those who added weight training to the weight-loss drug?",
    opciones: ["Perdieron muchos más kilos", "Necesitaron menos dosis del fármaco", "Conservaron más músculo y ganaron fuerza", "Tuvieron menos efectos digestivos"],
    opciones_en: ["They lost many more kilos", "They needed a lower dose of the drug", "They kept more muscle and gained strength", "They had fewer digestive side effects"],
    correcta: 2,
    explicacion: "Los kilos perdidos fueron casi iguales en ambos grupos; la diferencia estuvo en que el entrenamiento redujo la pérdida de masa magra y mejoró la fuerza. Los efectos digestivos fueron similares en los dos grupos.",
    explicacion_en: "Weight loss was almost the same in both groups; the difference was that training reduced lean mass loss and improved strength. Digestive side effects were similar in both groups."
  },
  {
    fecha: "2026-12-12",
    area: "Salud de la mujer",
    area_en: "Women's health",
    titulo: "Hacer ejercicio en grupo durante el embarazo ayuda a recuperar antes el peso tras el parto",
    titulo_en: "Group exercise during pregnancy helps women get back to their weight sooner after birth",
    resumen:
      "Un ensayo con 350 embarazadas sanas en España comparó la atención habitual con un programa de ejercicio moderado en grupo, tres sesiones de una hora por semana desde el primer trimestre hasta el final del embarazo, al que acudieron de media el 72 % de las sesiones. " +
      "Ambos grupos ganaron un peso adecuado durante el embarazo, pero las que hicieron ejercicio retuvieron menos kilos tras el parto, tanto en los dos primeros meses como al cabo de 10 y 12 meses. " +
      "El ejercicio no cambió el tipo de parto, los desgarros ni el tamaño del bebé; el peso se tomó de las historias clínicas y se analizó a unas 290 mujeres.",
    resumen_en:
      "A trial with 350 healthy pregnant women in Spain compared usual care with a moderate group exercise programme, three one-hour sessions a week from the first trimester to the end of pregnancy, with an average attendance of 72% of sessions. " +
      "Both groups gained an appropriate amount of weight during pregnancy, but those who exercised kept fewer kilos after giving birth, both in the first two months and after 10 and 12 months. " +
      "Exercise did not change the type of delivery, tears or the baby's size; weight was taken from medical records and about 290 women were analysed.",
    fuente: "Frontiers in Global Women's Health (ensayo aleatorizado, Zhang, Barakat et al., Universidad Politécnica de Madrid, noviembre 2026)",
    url: "https://doi.org/10.3389/fgwh.2026.1991516",
    pregunta: "¿Qué consiguieron las embarazadas que siguieron el programa de ejercicio en grupo?",
    pregunta_en: "What did the pregnant women who followed the group exercise programme achieve?",
    opciones: ["Retener menos peso tras el parto", "Ganar mucho menos peso en el embarazo", "Tener menos cesáreas", "Tener bebés más pequeños"],
    opciones_en: ["Keeping less weight after giving birth", "Gaining much less weight during pregnancy", "Having fewer caesarean sections", "Having smaller babies"],
    correcta: 0,
    explicacion: "La diferencia apareció después del parto: retuvieron menos peso a los 1, 2, 10 y 12 meses. Durante el embarazo ambos grupos ganaron un peso similar y adecuado, y no hubo diferencias en el tipo de parto ni en el tamaño del bebé.",
    explicacion_en: "The difference appeared after birth: they retained less weight at 1, 2, 10 and 12 months. During pregnancy both groups gained a similar, appropriate amount of weight, and there were no differences in type of delivery or baby size."
  },
  {
    fecha: "2026-12-11",
    area: "Oncología",
    area_en: "Oncology",
    titulo: "Un año de dieta y ejercicio guiado ayuda a controlar el peso tras el cáncer de mama",
    titulo_en: "A year of diet and supervised exercise helps control weight after breast cancer",
    resumen:
      "Un ensayo en 7 hospitales de Cataluña siguió a 644 mujeres que habían terminado el tratamiento de un cáncer de mama no metastásico: la mitad recibió un programa de un año con dieta equilibrada y baja en calorías y ejercicio moderado supervisado, y la otra mitad la atención habitual. " +
      "Con el programa, el 61,5 % logró controlar su peso (mantenerlo en rango sano o perder al menos un 5 % si tenía sobrepeso), frente al 41,8 % sin él; las mujeres con peso normal no engordaron, mientras que las del grupo control ganaron de media un 2,4 %. " +
      "Es un análisis secundario de un ensayo aleatorizado sin cegamiento, por lo que confirma una tendencia pero no estaba diseñado específicamente para medir este resultado.",
    resumen_en:
      "A trial in 7 hospitals in Catalonia (Spain) followed 644 women who had finished treatment for non-metastatic breast cancer: half took part in a one-year programme with a balanced, lower-calorie diet and supervised moderate exercise, and half received usual care. " +
      "With the programme, 61.5% managed to control their weight (keeping it in a healthy range, or losing at least 5% if overweight), compared with 41.8% without it; women of normal weight did not gain weight, while those in the control group gained 2.4% on average. " +
      "It is a secondary analysis of an open-label randomised trial, so it supports a trend but was not specifically designed to measure this outcome.",
    fuente: "JAMA Network Open (ensayo aleatorizado PREDICOP, análisis post hoc, Bonet, Agudo et al., Institut Català d'Oncologia, diciembre 2026)",
    url: "https://doi.org/10.1001/jamanetworkopen.2026.47517",
    pregunta: "¿Qué ocurrió con el peso de las mujeres con peso normal que siguieron el programa de dieta y ejercicio?",
    pregunta_en: "What happened to the weight of the normal-weight women who followed the diet and exercise programme?",
    opciones: ["Perdieron más del 10 %", "Se mantuvo estable", "Aumentó un 2,4 %", "Aumentó más que en el grupo control"],
    opciones_en: ["They lost more than 10%", "It stayed stable", "It rose by 2.4%", "It rose more than in the control group"],
    correcta: 1,
    explicacion: "Las mujeres con peso normal del programa mantuvieron su peso (cambio medio del 0 %), mientras que las del grupo control ganaron un 2,4 %. Es un análisis secundario, así que conviene confirmarlo en estudios diseñados para ello.",
    explicacion_en: "Normal-weight women in the programme kept their weight stable (average change 0%), while those in the control group gained 2.4%. It is a secondary analysis, so it should be confirmed in studies designed for this purpose."
  },
  {
    fecha: "2026-12-10",
    area: "Rehabilitación respiratoria",
    area_en: "Respiratory rehabilitation",
    titulo: "El ejercicio mejora las vías aéreas pequeñas en la EPOC, aunque la espirometría no lo vea",
    titulo_en: "Exercise with COPD improves the small airways, even when spirometry misses it",
    resumen:
      "Un estudio sueco con 62 personas con EPOC estable (de leve a grave) probó 12 semanas de ejercicio, tres sesiones por semana: dos en pequeños grupos guiados por fisioterapeutas y una en casa, combinando ejercicio aeróbico y de fuerza adaptado a cada persona. " +
      "Una prueba que mide la resistencia de las vías aéreas respirando con normalidad (oscilometría de impulso) detectó mejoras claras en las vías respiratorias pequeñas, mientras que la espirometría clásica apenas cambió; además, caminaron de media 28 metros más en 6 minutos y se levantaron 2,5 veces más de la silla en un minuto. " +
      "Es un estudio sin grupo control (cada participante se compara consigo mismo), así que no demuestra por sí solo que el ejercicio sea la causa.",
    resumen_en:
      "A Swedish study of 62 people with stable COPD (mild to severe) tested 12 weeks of exercise, three sessions a week: two small-group sessions led by physiotherapists and one at home, combining aerobic and strength training tailored to each person. " +
      "A test that measures airway resistance during normal breathing (impulse oscillometry) found clear improvements in the small airways, while standard spirometry barely changed; participants also walked 28 metres further on average in 6 minutes and stood up from a chair 2.5 more times in one minute. " +
      "The study had no control group (each participant was compared with themselves), so on its own it does not prove that exercise was the cause.",
    fuente: "Respiratory Research (Cederberg et al., Universidad de Lund y Universidad de Uppsala, Suecia, 2026)",
    url: "https://doi.org/10.1186/s12931-026-03933-7",
    pregunta: "¿Qué prueba detectó con más claridad la mejora de las vías respiratorias pequeñas tras el ejercicio?",
    pregunta_en: "Which test most clearly detected the improvement in the small airways after exercise?",
    opciones: ["La espirometría clásica", "Una radiografía de tórax", "La oscilometría de impulso", "Un análisis de sangre"],
    opciones_en: ["Standard spirometry", "A chest X-ray", "Impulse oscillometry", "A blood test"],
    correcta: 2,
    explicacion: "La oscilometría de impulso, que mide la resistencia de las vías aéreas respirando con normalidad, mostró mejoras claras; la espirometría apenas cambió. Al no haber grupo control, el resultado debe confirmarse en ensayos aleatorizados.",
    explicacion_en: "Impulse oscillometry, which measures airway resistance during normal breathing, showed clear improvements, while spirometry barely changed. As there was no control group, the result needs confirming in randomised trials."
  },
  {
    fecha: "2026-12-09",
    area: "Ejercicio y prevención",
    area_en: "Exercise and prevention",
    titulo: "Hacer deporte de adolescente se asocia a un corazón algo más sano 20 años después",
    titulo_en: "Playing sports as a teenager is linked to slightly better heart health 20 years later",
    resumen:
      "Un estudio siguió durante más de dos décadas a 2.470 personas de una gran muestra representativa de Estados Unidos: quienes hacían deporte entre los 12 y los 19 años tenían, entre los 33 y los 43, una puntuación de salud cardiovascular algo mejor (69 frente a 66 sobre 100), con mejores hábitos y mejores valores de tensión, colesterol o peso. " +
      "La ventaja se mantuvo al tener en cuenta los ingresos familiares, el sexo o la salud en la infancia, aunque es pequeña. " +
      "Haber vivido adversidades en la infancia (maltrato, violencia, falta de hogar) se asoció a peores hábitos, y el deporte no compensó ese efecto. Es un estudio observacional: muestra una asociación, no demuestra que el deporte sea la causa.",
    resumen_en:
      "A study followed 2,470 people from a large, nationally representative US sample for more than two decades: those who played sports between ages 12 and 19 had, at ages 33 to 43, a slightly better heart health score (69 vs 66 out of 100), with better habits and better blood pressure, cholesterol or weight values. " +
      "The advantage held after accounting for family income, sex or childhood health, although it is small. " +
      "Childhood adversity (maltreatment, violence, homelessness) was linked to worse habits, and sport did not offset that effect. It is an observational study: it shows an association, not proof that sport is the cause.",
    fuente: "Psychology & Health (estudio longitudinal con datos de Add Health, Mickel et al., Universidad de Denver y Universidad de Utah, diciembre 2026)",
    url: "https://doi.org/10.1080/08870446.2026.2752357",
    pregunta: "Entre quienes vivieron adversidades en la infancia, ¿qué efecto tuvo haber hecho deporte en la adolescencia?",
    pregunta_en: "Among people who experienced childhood adversity, what effect did playing sports as a teenager have?",
    opciones: ["Les protegió el corazón más que a nadie", "Hizo desaparecer sus malos hábitos", "Empeoró su tensión arterial", "No compensó el efecto de la adversidad"],
    opciones_en: ["It protected their heart more than anyone's", "It made their bad habits disappear", "It worsened their blood pressure", "It did not offset the effect of adversity"],
    correcta: 3,
    explicacion: "El deporte se asoció a mejor salud cardiovascular en general, pero no dio una protección extra a quienes sufrieron adversidades, que siguieron con peores hábitos. Al ser observacional, no prueba causa y efecto.",
    explicacion_en: "Sport was linked to better heart health overall, but gave no extra protection to those who experienced adversity, who still had worse habits. Being observational, it does not prove cause and effect."
  },
  {
    fecha: "2026-12-08",
    area: "Geriatría y caídas",
    area_en: "Geriatrics and falls",
    titulo: "Ejercicio con juegos en la residencia: los mayores ganan equilibrio y agilidad en 14 semanas",
    titulo_en: "Game-based exercise in care homes: residents gain balance and mobility in 14 weeks",
    resumen:
      "En cuatro residencias de Valencia, 80 personas de 75 años o más se repartieron al azar entre un programa de ejercicio en grupo con juegos (FEXO: fuerza, equilibrio y marcha en clave lúdica) durante 14 semanas o una lista de espera. " +
      "Quienes hicieron el programa mejoraron su 'capacidad intrínseca' (movilidad, ánimo, sentidos) y fueron más rápidos y estables al levantarse, caminar y mantener el equilibrio, mientras que el grupo en espera empeoró. " +
      "Acudieron de media al 86 % de las sesiones y no hubo efectos adversos graves por el ejercicio. Es un estudio pequeño y corto, así que falta comprobar si el beneficio se mantiene y si reduce las caídas.",
    resumen_en:
      "In four care homes in Valencia (Spain), 80 people aged 75 or over were randomly assigned to a 14-week group exercise programme with games (FEXO: strength, balance and walking in a playful format) or to a waiting list. " +
      "Those in the programme improved their 'intrinsic capacity' (mobility, mood, senses) and became faster and steadier when standing up, walking and balancing, while the waiting-list group got worse. " +
      "On average they attended 86% of sessions and there were no serious adverse events from the exercise. It is a small, short study, so it is not yet known whether the benefit lasts or whether it reduces falls.",
    fuente: "Age and Ageing (ensayo aleatorizado multicéntrico FEXO, Picher-Martínez, Benavent-Caballer et al., Universidad CEU Cardenal Herrera, Valencia, noviembre 2026)",
    url: "https://doi.org/10.1093/ageing/afag347",
    pregunta: "¿Qué ocurrió con los residentes que se quedaron en lista de espera, sin hacer el programa de ejercicio con juegos?",
    pregunta_en: "What happened to the residents who stayed on the waiting list, without doing the game-based exercise programme?",
    opciones: ["Mejoraron igual que los del programa", "Empeoraron en esas 14 semanas", "Tuvieron más efectos adversos graves", "Abandonaron la residencia"],
    opciones_en: ["They improved as much as the programme group", "They got worse over those 14 weeks", "They had more serious adverse events", "They left the care home"],
    correcta: 1,
    explicacion: "El grupo en lista de espera empeoró en capacidad y función física, mientras que el del programa mejoró. Son solo 80 personas y 14 semanas, así que hacen falta estudios más largos.",
    explicacion_en: "The waiting-list group declined in capacity and physical function, while the programme group improved. It involved only 80 people over 14 weeks, so longer studies are needed."
  },
  {
    fecha: "2026-12-07",
    area: "Enfermería y cuidados",
    area_en: "Nursing and care",
    titulo: "Un plan de cuidados de enfermería reduce a menos de la mitad las úlceras por presión en la UCI",
    titulo_en: "A nurse-led care bundle cuts ICU pressure sores by more than half",
    resumen:
      "En un ensayo aleatorizado con 90 pacientes de una UCI de Estambul, las enfermeras aplicaron un paquete de cuidados: valorar el riesgo en cada turno, revisar la piel, cambiar de postura cada 2 horas, mantener la piel limpia y seca y poner apósitos protectores de espuma. " +
      "Sufrieron una úlcera por presión el 17,8 % de los pacientes con este plan frente al 46,7 % con los cuidados habituales: de cada 4 pacientes atendidos así, se evita aproximadamente una úlcera. " +
      "El plan costó más por paciente, pero los autores calculan que compensa por cada úlcera evitada. Es un estudio de un solo hospital y con pocos pacientes, así que hacen falta ensayos más grandes.",
    resumen_en:
      "In a randomised trial with 90 patients in an intensive care unit in Istanbul, nurses applied a care bundle: assessing risk every shift, checking the skin, turning patients every 2 hours, keeping skin clean and dry and using protective foam dressings. " +
      "Pressure sores developed in 17.8% of patients on this plan versus 46.7% with usual care: for roughly every 4 patients cared for this way, one sore is prevented. " +
      "The plan cost more per patient, but the authors estimate it is worth it for each sore avoided. It is a single-hospital study with few patients, so larger trials are needed.",
    fuente: "Nursing Open (ensayo aleatorizado con evaluación económica, Demir-Uctepe y Karadag, Universidad Koç, Turquía, noviembre 2026)",
    url: "https://doi.org/10.1002/nop2.70771",
    pregunta: "Con el plan de cuidados de enfermería, ¿qué porcentaje de pacientes de la UCI acabó con una úlcera por presión?",
    pregunta_en: "With the nurse-led care bundle, what percentage of ICU patients ended up with a pressure sore?",
    opciones: ["Ninguno", "Casi la mitad", "Alrededor del 18 %", "Más del 70 %"],
    opciones_en: ["None", "Almost half", "About 18%", "More than 70%"],
    correcta: 2,
    explicacion: "Con el plan, el 17,8 % tuvo una úlcera frente al 46,7 % (casi la mitad) con los cuidados habituales. Es un solo hospital y 90 pacientes, así que el resultado debe confirmarse en estudios más grandes.",
    explicacion_en: "With the bundle, 17.8% developed a sore versus 46.7% (almost half) with usual care. It was a single hospital with 90 patients, so the result needs confirming in larger studies."
  },
  {
    fecha: "2026-12-06",
    area: "Neurorrehabilitación",
    area_en: "Neurorehabilitation",
    titulo: "Hacer fuerza sobre superficies inestables mejora algo la mente de mayores con fallos de memoria",
    titulo_en: "Strength training on wobbly surfaces gives a small mental boost to older adults with memory problems",
    resumen:
      "Un ensayo aleatorizado de Brasil, con apoyo de universidades de Canadá y Portugal, siguió a 162 personas de 65 años o más con probable deterioro cognitivo leve: la mitad hizo ejercicios de fuerza sobre cojines de equilibrio y semiesferas inestables dos veces por semana durante 24 semanas, y la otra mitad, estiramientos y relajación suaves. " +
      "A los seis meses, el grupo de fuerza en superficies inestables mejoró en dos pruebas de atención y lenguaje (repetir series de números y decir palabras que empiezan por una letra), pero no en el resto de pruebas de memoria y funciones mentales. " +
      "Las mejoras fueron pequeñas y aún no se sabe si se notan en el día a día, así que es una pista prometedora, no una forma demostrada de prevenir la demencia.",
    resumen_en:
      "A randomised trial from Brazil, with support from universities in Canada and Portugal, followed 162 people aged 65 or over with probable mild cognitive impairment: half did strength exercises on balance pads and unstable half-domes twice a week for 24 weeks, and the other half did gentle stretching and relaxation. " +
      "After six months, the unstable-surface strength group improved on two attention and language tests (repeating number sequences and naming words that start with a given letter), but not on the rest of the memory and thinking tests. " +
      "The gains were small and it is not yet known whether they make a difference in daily life, so this is a promising lead, not a proven way to prevent dementia.",
    fuente: "The Journal of Nutrition, Health & Aging (ensayo aleatorizado con evaluador ciego, da Silva, de Souza et al., UNIVASF, Brasil, noviembre 2026)",
    url: "https://doi.org/10.1016/j.jnha.2026.101030",
    pregunta: "En este ensayo, ¿qué hizo el grupo que mejoró en algunas pruebas de atención y lenguaje?",
    pregunta_en: "In this trial, what did the group that improved on some attention and language tests do?",
    opciones: ["Ejercicios de fuerza sobre superficies inestables", "Estiramientos y relajación suaves", "Caminar a paso rápido cada día", "Natación en piscina climatizada"],
    opciones_en: ["Strength exercises on unstable surfaces", "Gentle stretching and relaxation", "Brisk walking every day", "Swimming in a heated pool"],
    correcta: 0,
    explicacion: "El grupo que hizo fuerza sobre cojines y semiesferas inestables mejoró en dos pruebas frente al grupo de estiramientos y relajación. Las diferencias fueron pequeñas y solo aparecieron en dos de las pruebas.",
    explicacion_en: "The group that did strength work on unstable pads and half-domes improved on two tests compared with the stretching and relaxation group. The differences were small and appeared in only two of the tests."
  },
  {
    fecha: "2026-12-05",
    area: "Salud mental",
    area_en: "Mental health",
    titulo: "Hacer pesas alivia los síntomas de depresión, sobre todo en quienes ya tienen un trastorno mental",
    titulo_en: "Lifting weights eases depressive symptoms, especially in people with a mental illness",
    resumen:
      "Un equipo de la Universidad de Limerick (Irlanda) reunió 80 ensayos aleatorizados con más de 6.000 personas y los publicó en JAMA Network Open: el entrenamiento de fuerza redujo los síntomas de depresión de forma moderada frente a no hacer nada y de forma pequeña, pero real, frente a otras actividades como el ejercicio aeróbico, la relajación o la educación sanitaria. " +
      "El beneficio fue mayor en personas con un problema de salud mental que en personas sin él. " +
      "Es un análisis de muchos estudios distintos entre sí, solo unos pocos incluían a personas diagnosticadas de depresión y casi todos duraban 12 semanas o menos, así que no demuestra que las pesas sustituyan a la medicación o a la psicoterapia.",
    resumen_en:
      "A University of Limerick (Ireland) team pooled 80 randomised trials with more than 6,000 people and published the results in JAMA Network Open: strength training reduced depressive symptoms moderately compared with doing nothing, and by a small but real amount compared with other activities such as aerobic exercise, relaxation or health education. " +
      "The benefit was larger in people with a mental health condition than in people without one. " +
      "It is an analysis of many quite different studies, only a few included people diagnosed with depression and almost all lasted 12 weeks or less, so it does not show that weights can replace medication or psychotherapy.",
    fuente: "JAMA Network Open (metaanálisis, O'Sullivan, Herring et al., Universidad de Limerick, noviembre 2026)",
    url: "https://doi.org/10.1001/jamanetworkopen.2026.44254",
    pregunta: "Según este metaanálisis, ¿en quiénes alivió más la depresión el entrenamiento de fuerza al compararlo con otras actividades?",
    pregunta_en: "According to this meta-analysis, in whom did strength training ease depression the most when compared with other activities?",
    opciones: ["En deportistas profesionales", "En personas sin ningún problema de salud", "En menores de 18 años", "En personas con un problema de salud mental"],
    opciones_en: ["In professional athletes", "In people with no health problems", "In people under 18", "In people with a mental health condition"],
    correcta: 3,
    explicacion: "Frente a otras actividades, el efecto fue mayor en personas con un trastorno mental que en personas sin él. Aun así, pocos ensayos incluían depresión diagnosticada y casi ninguno duraba más de 12 semanas.",
    explicacion_en: "Compared with other activities, the effect was larger in people with a mental illness than in those without. Even so, few trials included diagnosed depression and almost none lasted longer than 12 weeks."
  },
  {
    fecha: "2026-12-04",
    area: "Rehabilitación cardiaca",
    area_en: "Cardiac rehabilitation",
    titulo: "Un año de ejercicio guiado casi reduce a la mitad el tiempo en fibrilación auricular",
    titulo_en: "A year of guided exercise nearly halves the time spent in atrial fibrillation",
    resumen:
      "Un ensayo noruego publicado en The BMJ repartió al azar a 295 personas con fibrilación auricular (una arritmia frecuente) y poco activas: la mitad hizo un año de ejercicio adaptado, con 8 sesiones intensas supervisadas al principio y después seguimiento a distancia con reloj inteligente y app; la otra mitad siguió su atención habitual. " +
      "Un pequeño monitor implantado registró el ritmo del corazón todo el año: el grupo de ejercicio pasó el 3,9 % del tiempo en arritmia frente al 7,1 % del otro grupo, un 45 % menos, y tuvo menos ingresos por la arritmia. " +
      "La calidad de vida mejoró en ambos grupos sin diferencias, los participantes sabían a qué grupo pertenecían y el estudio se hizo en tres hospitales noruegos.",
    resumen_en:
      "A Norwegian trial published in The BMJ randomly split 295 people with atrial fibrillation (a common heart rhythm disorder) who were not very active: half did a year of tailored exercise, with 8 supervised high-intensity sessions at the start and then remote follow-up with a smartwatch and app; the other half continued usual care. " +
      "A small implanted monitor recorded the heart rhythm all year: the exercise group spent 3.9% of the time in arrhythmia versus 7.1% in the other group, 45% less, and had fewer admissions for the arrhythmia. " +
      "Quality of life improved in both groups with no difference, participants knew which group they were in, and the study was run in three Norwegian hospitals.",
    fuente: "The BMJ (ensayo aleatorizado NEXAF, Nes et al., NTNU, Noruega, diciembre 2026)",
    url: "https://www.news-medical.net/news/20261202/Structured-exercise-reduces-atrial-fibrillation-burden-by-4525-in-trial.aspx",
    pregunta: "En el ensayo NEXAF, ¿qué ocurrió con el tiempo en arritmia en el grupo que hizo un año de ejercicio guiado?",
    pregunta_en: "In the NEXAF trial, what happened to time in arrhythmia in the group that did a year of guided exercise?",
    opciones: ["Desapareció por completo", "Aumentó ligeramente", "Bajó alrededor de un 45 %", "No cambió respecto al otro grupo"],
    opciones_en: ["It disappeared completely", "It increased slightly", "It fell by about 45%", "It did not change compared with the other group"],
    correcta: 2,
    explicacion: "El grupo de ejercicio pasó un 3,9 % del tiempo en fibrilación auricular frente al 7,1 % del grupo control, un 45 % menos. La calidad de vida, en cambio, mejoró igual en ambos grupos y el estudio no fue ciego.",
    explicacion_en: "The exercise group spent 3.9% of the time in atrial fibrillation versus 7.1% in the control group, 45% less. Quality of life, however, improved equally in both groups and the study was not blinded."
  },
  {
    fecha: "2026-12-03",
    area: "Salud digital",
    area_en: "Digital health",
    titulo: "Grabarte con el móvil levantándote de la silla mide tu fuerza casi como en el laboratorio",
    titulo_en: "Filming yourself standing up from a chair with your phone measures strength almost like a lab",
    resumen:
      "Un estudio británico publicado en JMIR Aging comparó en 29 mayores de 60 años la prueba de levantarse y sentarse 5 veces de una silla hecha en el laboratorio con la misma prueba grabada en casa con su propio móvil y cronometrada después por un investigador. " +
      "Los tiempos fueron muy parecidos (en casa, de media, 0,3 segundos más rápidos) y ambos se relacionaron de forma moderada con la fuerza de los muslos medida con una máquina. " +
      "Es una muestra pequeña y aún falta comprobar si el resultado se repite de un día a otro y si detecta los cambios, así que de momento sirve más para grupos que para valorar a una persona concreta.",
    resumen_en:
      "A British study published in JMIR Aging compared, in 29 adults over 60, the test of standing up and sitting down 5 times from a chair done in the lab with the same test filmed at home on their own phone and timed later by a researcher. " +
      "The times were very similar (at home, on average, 0.3 seconds faster) and both were moderately related to thigh strength measured with a machine. " +
      "It is a small sample, and it still needs to be checked whether the result repeats from one day to the next and picks up changes, so for now it is more useful for groups than for assessing an individual person.",
    fuente: "JMIR Aging (estudio de validez con 29 mayores, Reino Unido, noviembre 2026)",
    url: "https://aging.jmir.org/2026/1/e108345",
    pregunta: "¿Qué encontró el estudio al comparar la prueba de la silla grabada en casa con el móvil y la hecha en el laboratorio?",
    pregunta_en: "What did the study find when comparing the chair test filmed at home on a phone with the one done in the lab?",
    opciones: ["Los tiempos fueron muy parecidos", "En casa todos tardaron el doble", "El móvil no pudo grabar la prueba", "Solo funcionó en menores de 40 años"],
    opciones_en: ["The times were very similar", "At home everyone took twice as long", "The phone could not record the test", "It only worked in people under 40"],
    correcta: 0,
    explicacion: "La versión grabada en casa dio tiempos muy cercanos a los del laboratorio (solo 0,3 segundos más rápida de media). Aun así, fueron 29 personas y falta comprobar su fiabilidad en días distintos.",
    explicacion_en: "The home-filmed version gave times very close to the lab ones (only 0.3 seconds faster on average). Even so, it involved 29 people and its reliability on different days still needs to be checked."
  },
  {
    fecha: "2026-12-02",
    area: "Deporte y lesiones",
    area_en: "Sports and injuries",
    titulo: "Pinchar el tendón de Aquiles no funciona mejor que un placebo a largo plazo",
    titulo_en: "Achilles tendon injections work no better than a placebo in the long run",
    resumen:
      "Un ensayo australiano publicado en The BMJ repartió al azar a 192 adultos con dolor crónico en el tendón de Aquiles en tres grupos: inyección simulada, inyección de gran volumen sin corticoide o con corticoide; todos siguieron además el mismo programa de ejercicio. " +
      "Al cabo de un año no hubo diferencias claras de dolor ni de función entre los tres grupos. El corticoide dio una pequeña mejora a las 6 semanas, pero a los 6 meses iba peor que la inyección sin corticoide. " +
      "Es un solo ensayo, con participantes captados sobre todo por redes sociales y sin poder cegar a quien inyectaba.",
    resumen_en:
      "An Australian trial published in The BMJ randomly split 192 adults with long-standing Achilles tendon pain into three groups: a sham injection, a high-volume injection without corticosteroid, or one with corticosteroid; everyone also followed the same exercise programme. " +
      "After one year there were no clear differences in pain or function between the three groups. The corticosteroid gave a small improvement at 6 weeks, but at 6 months it did worse than the injection without corticosteroid. " +
      "It is a single trial, with participants recruited mostly through social media and without blinding the person giving the injections.",
    fuente: "The BMJ (ensayo aleatorizado de 192 personas, Melbourne, octubre 2026)",
    url: "https://bmjgroup.com/achilles-injections-show-no-meaningful-benefit-over-sham-treatment/",
    pregunta: "Según el ensayo, ¿qué pasó al cabo de un año con las inyecciones en el tendón de Aquiles?",
    pregunta_en: "According to the trial, what happened after one year with the Achilles tendon injections?",
    opciones: ["Curaron a casi todos los pacientes", "No fueron claramente mejores que una inyección simulada", "Solo funcionaron sin hacer ejercicio", "Causaron roturas del tendón"],
    opciones_en: ["They cured almost every patient", "They were not clearly better than a sham injection", "They only worked without exercise", "They caused tendon ruptures"],
    correcta: 1,
    explicacion: "A los 12 meses no hubo diferencias claras frente a la inyección simulada; el corticoide solo ayudó un poco a corto plazo. Todos hicieron ejercicio, que sigue siendo la base del tratamiento. Es un único ensayo de tamaño moderado.",
    explicacion_en: "At 12 months there were no clear differences versus the sham injection; the corticosteroid only helped a little in the short term. Everyone did exercise, which remains the basis of treatment. It is a single, moderately sized trial."
  },
  {
    fecha: "2026-12-01",
    area: "Oncología",
    area_en: "Oncology",
    titulo: "Moverse antes del tratamiento del cáncer colorrectal da la mayor mejora de forma física",
    titulo_en: "Exercising before colorectal cancer treatment brings the biggest fitness gains",
    resumen: "Una revisión de 26 ensayos con 1.731 personas con cáncer colorrectal concluye que el ejercicio mejora la capacidad aeróbica y la fuerza muscular, sobre todo cuando se hace antes de la cirugía o del tratamiento (la llamada prehabilitación). Los mejores resultados se asociaron a sesiones frecuentes (5 a 7 por semana) y supervisadas, mientras que durante la quimioterapia el beneficio fue menor y no significativo. Son comparaciones entre estudios distintos, no una dosis demostrada, y la calidad de la evidencia va de moderada a muy baja.",
    resumen_en: "A review of 26 trials including 1,731 people with colorectal cancer concludes that exercise improves aerobic capacity and muscle strength, especially when done before surgery or treatment (so-called prehabilitation). The best results were linked to frequent sessions (5 to 7 per week) with supervision, while during chemotherapy the benefit was smaller and not significant. These are comparisons across different studies, not a proven dose, and the quality of the evidence ranges from moderate to very low.",
    fuente: "European Journal of Sport Science (Wang, Choi et al., Sungshin Women's University, revisión sistemática y metaanálisis de 26 ensayos, noviembre 2026)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13725542/",
    pregunta: "Según la revisión, ¿en qué momento el ejercicio mejoró más la forma física en el cáncer colorrectal?",
    pregunta_en: "According to the review, when did exercise improve fitness the most in colorectal cancer?",
    opciones: ["Durante la quimioterapia","Solo años después de terminar el tratamiento","Antes del tratamiento, como preparación","No hubo diferencias entre momentos"],
    opciones_en: ["During chemotherapy","Only years after finishing treatment","Before treatment, as preparation","There were no differences between stages"],
    correcta: 2,
    explicacion: "El efecto fue mayor en la prehabilitación, seguido de la etapa de superviviente; durante la quimioterapia no fue significativo. Son datos combinados de estudios distintos y la evidencia es de calidad moderada a muy baja.",
    explicacion_en: "The effect was largest in prehabilitation, followed by the survivorship stage; during chemotherapy it was not significant. These are pooled data from different studies and the evidence is of moderate to very low quality."
  },
  {
    fecha: "2026-11-30",
    area: "Geriatría y caídas",
    area_en: "Geriatrics and falls",
    titulo: "Pesas hasta el cansancio: los mayores frágiles ganan fuerza aunque levanten poco peso",
    titulo_en: "Lifting to fatigue: frail older adults gain strength even with light weights",
    resumen: "En un ensayo aleatorizado en Ámsterdam con mayores frágiles (edad media de 74 años), 12 semanas de entrenamiento de fuerza dos veces por semana, repitiendo cada ejercicio hasta no poder más, aumentaron la fuerza de piernas unos 25 kg en la prensa y mejoraron levantarse de la silla. Lo llamativo es que no hubo una intensidad mejor que otra: cargas ligeras, medias o altas funcionaron de forma parecida si se llegaba al cansancio. El estudio duró solo tres meses y no tuvo un grupo sin entrenar para comparar.",
    resumen_en: "In a randomised trial in Amsterdam with frail older adults (average age 74), 12 weeks of strength training twice a week, repeating each exercise until they could do no more, increased leg strength by about 25 kg on the leg press and improved getting up from a chair. Strikingly, no intensity was better than another: light, medium or heavy loads worked similarly as long as people reached fatigue. The study lasted only three months and had no non-training group for comparison.",
    fuente: "Journal of Cachexia, Sarcopenia and Muscle (Benali, Weijs et al., Amsterdam University of Applied Sciences / Amsterdam UMC, ensayo aleatorizado TEAMS, noviembre 2026)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13810346/",
    pregunta: "¿Qué hizo falta para que los mayores ganaran fuerza, según el estudio?",
    pregunta_en: "What was needed for older adults to gain strength, according to the study?",
    opciones: ["Levantar siempre cargas muy pesadas","Repetir cada ejercicio hasta el cansancio, con cualquier carga","Tomar suplementos de proteína a diario","Entrenar todos los días de la semana"],
    opciones_en: ["Always lifting very heavy loads","Repeating each exercise to fatigue, with any load","Taking protein supplements every day","Training every day of the week"],
    correcta: 1,
    explicacion: "Con cargas ligeras, medias o altas la mejora fue parecida siempre que se llegara al cansancio; añadir proteína no cambió ese patrón. Es un ensayo de solo 12 semanas y sin grupo que no entrenara.",
    explicacion_en: "With light, medium or heavy loads the improvement was similar as long as people reached fatigue; adding protein did not change this pattern. It is a 12-week trial with no non-training group."
  },
  {
    fecha: "2026-11-29",
    area: "Salud de la mujer",
    area_en: "Women's health",
    titulo: "Entrenar el suelo pélvico tras el parto funciona, y aún más con biofeedback en pantalla",
    titulo_en: "Pelvic floor training after childbirth works, and even better with on-screen biofeedback",
    resumen: "En un ensayo con 120 madres primerizas (tras parto vaginal o cesárea), seis semanas de ejercicios de suelo pélvico con el método BeBo mejoraron la fuerza y la resistencia de esa musculatura y redujeron los escapes de orina frente a no entrenar. Los mejores resultados se vieron cuando los ejercicios se acompañaban de biofeedback, una señal en pantalla que muestra si el músculo se contrae bien. Es un estudio de un solo centro, con seguimiento corto y varios abandonos, así que falta ver si el efecto se mantiene a largo plazo.",
    resumen_en: "In a trial with 120 first-time mothers (after vaginal birth or caesarean section), six weeks of pelvic floor exercises using the BeBo method improved the strength and endurance of those muscles and reduced urine leakage compared with no training. The best results were seen when exercises were combined with biofeedback, an on-screen signal showing whether the muscle is contracting properly. It is a single-centre study with short follow-up and several dropouts, so it remains to be seen whether the effect lasts.",
    fuente: "Journal of Clinical Medicine (Handzlik-Waszkiewicz, Sulowska-Daszyk, Suder, University of Physical Culture in Cracow, ensayo aleatorizado, octubre 2026)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13705294/",
    pregunta: "¿Qué combinación dio los mejores resultados en el suelo pélvico de las madres?",
    pregunta_en: "Which combination gave the best pelvic floor results in the mothers?",
    opciones: ["No hacer ningún ejercicio","Solo reposo durante seis semanas","Solo una faja posparto","Ejercicios BeBo con biofeedback"],
    opciones_en: ["Doing no exercise at all","Rest only for six weeks","A postpartum girdle only","BeBo exercises with biofeedback"],
    correcta: 3,
    explicacion: "Entrenar mejoró la fuerza y redujo los escapes de orina, y añadir biofeedback dio el mayor beneficio. Es un ensayo pequeño, de un solo centro y con seguimiento de solo seis semanas.",
    explicacion_en: "Training improved strength and reduced urine leakage, and adding biofeedback gave the greatest benefit. It is a small, single-centre trial with only six weeks of follow-up."
  },
  {
    fecha: "2026-11-28",
    area: "Pediatría",
    area_en: "Paediatrics",
    titulo: "Ejercicio guiado por una app mejora la motricidad de niños con TDAH casi como con monitor",
    titulo_en: "App-guided exercise improves motor skills in children with ADHD about as much as a coach",
    resumen: "En un ensayo con 145 niños de 6 a 10 años con TDAH, un programa de 12 semanas que combinaba ejercicio físico y juegos cognitivos mejoró la coordinación, el equilibrio y el manejo de la pelota, tanto si se hacía con una aplicación móvil como con un entrenador en persona. Los niños del grupo control apenas cambiaron, y entre la app y el entrenador no hubo diferencias claras. Es un análisis secundario a corto plazo y comparado con una intervención mínima, así que hacen falta estudios más largos.",
    resumen_en: "In a trial with 145 children aged 6 to 10 with ADHD, a 12-week programme combining physical exercise and cognitive games improved coordination, balance and ball skills, whether it was delivered through a phone app or by an in-person coach. Children in the control group barely changed, and there was no clear difference between the app and the coach. This is a short-term secondary analysis compared with a minimal intervention, so longer studies are needed.",
    fuente: "Scandinavian Journal of Medicine & Science in Sports (Zhu, Ren et al., Beijing Normal University y otros centros de China, ensayo aleatorizado de tres brazos, noviembre 2026)",
    url: "https://pubmed.ncbi.nlm.nih.gov/42949431/",
    pregunta: "¿Qué ocurrió al comparar el programa con app y el programa con entrenador en persona?",
    pregunta_en: "What happened when the app programme was compared with the in-person coach programme?",
    opciones: ["La app fue claramente peor","Solo mejoró el grupo control","No hubo diferencias claras entre ambos","El entrenador duplicó los resultados"],
    opciones_en: ["The app was clearly worse","Only the control group improved","There was no clear difference between them","The coach doubled the results"],
    correcta: 2,
    explicacion: "Los dos grupos con ejercicio mejoraron más que el control y no se diferenciaron entre sí. Es un resultado a corto plazo (12 semanas) frente a una intervención mínima, por lo que conviene confirmarlo.",
    explicacion_en: "Both exercise groups improved more than the control group and did not differ from each other. This is a short-term result (12 weeks) against a minimal intervention, so it should be confirmed."
  },
  {
    fecha: "2026-11-27",
    area: "Ejercicio y prevención",
    area_en: "Exercise and prevention",
    titulo: "Moverse en el tiempo libre se asocia a menos demencia; el esfuerzo del trabajo, no",
    titulo_en: "Leisure-time activity is linked to less dementia; physical effort at work is not",
    resumen: "Un análisis que reúne 74 estudios con más de 4,2 millones de personas de 30 países encontró que quienes eran más activos en su tiempo libre tenían un 24% menos de riesgo de demencia que los menos activos. En cambio, quienes hacían más esfuerzo físico en el trabajo tenían un 20% más de riesgo. Son estudios observacionales, casi todos con actividad declarada por los propios participantes, así que muestran asociación y no prueban causa.",
    resumen_en: "An analysis pooling 74 studies with more than 4.2 million people from 30 countries found that those who were more active in their leisure time had a 24% lower risk of dementia than the least active. By contrast, people with more physical effort at work had a 20% higher risk. These are observational studies, almost all based on self-reported activity, so they show association rather than proving cause.",
    fuente: "The Lancet Public Health (Feter, Raichlen et al., USC Dornsife, revisión sistemática y metaanálisis, 2026; nota de prensa en ScienceDaily)",
    url: "https://www.sciencedaily.com/releases/2026/11/261125045246.htm",
    pregunta: "¿Qué tipo de actividad física se asoció a MÁS riesgo de demencia en este análisis?",
    pregunta_en: "Which type of physical activity was linked to a HIGHER risk of dementia in this analysis?",
    opciones: ["El deporte en el tiempo libre","El esfuerzo físico en el trabajo","Pasear por el campo","Bailar con amigos"],
    opciones_en: ["Sport in leisure time","Physical effort at work","Walking in the countryside","Dancing with friends"],
    correcta: 1,
    explicacion: "La actividad física en el trabajo se asoció a un 20% más de riesgo, mientras que la del tiempo libre se asoció a un 24% menos. Al ser estudios observacionales con actividad autodeclarada, no demuestran que el trabajo físico cause demencia.",
    explicacion_en: "Physical activity at work was linked to a 20% higher risk, while leisure-time activity was linked to a 24% lower risk. Because these are observational studies with self-reported activity, they do not prove that physical work causes dementia."
  },
  {
    fecha: "2026-11-26",
    area: "Neurorrehabilitación",
    area_en: "Neurorehabilitation",
    titulo: "Moverse al ritmo de la música en casa podría ayudar tras un ictus, apunta un estudio piloto",
    titulo_en: "Moving to rhythm and music at home may help after a stroke, a pilot study suggests",
    resumen: "En un estudio piloto en Indonesia con 30 personas que habían tenido un ictus en los dos meses anteriores, quienes añadieron en casa durante un mes ejercicios guiados por ritmo y música (el método Ronnie Gardiner) tenían con más frecuencia fuerza útil en brazos y piernas al final (93% frente a 53%), aunque ese grupo ya partía con más fuerza. Más de ellos caminaban sin ayuda (73% frente a 47%), pero esa diferencia podía deberse al azar. Es un estudio pequeño, sin sorteo de grupos y con poca asistencia a las sesiones, así que hacen falta ensayos más grandes.",
    resumen_en: "In a pilot study in Indonesia with 30 people who had had a stroke in the previous two months, those who added a month of home exercises guided by rhythm and music (the Ronnie Gardiner Method) more often had useful arm and leg strength at the end (93% vs 53%), although that group already started out stronger. More of them could walk without help (73% vs 47%), but that difference may be due to chance. It is a small, non-randomised study with low session attendance, so larger trials are needed.",
    fuente: "The Open Neurology Journal (Huwae et al., Universidad de Pattimura, estudio piloto cuasiexperimental, 2026; nota de prensa en EurekAlert)",
    url: "https://www.eurekalert.org/news-releases/1152435",
    pregunta: "¿Qué tipo de ejercicios en casa se probaron en este estudio tras un ictus?",
    pregunta_en: "What kind of home exercises were tested in this stroke study?",
    opciones: ["Natación en piscina","Pesas con máquinas de gimnasio","Movimientos guiados por ritmo y música","Juegos de realidad virtual con gafas"],
    opciones_en: ["Swimming in a pool","Weight machines at a gym","Movements guided by rhythm and music","Virtual reality games with a headset"],
    correcta: 2,
    explicacion: "El programa usaba ritmo y música para guiar los movimientos (método Ronnie Gardiner). Los resultados son prometedores pero preliminares: solo 30 personas, sin sorteo de grupos y con el grupo tratado partiendo con más fuerza.",
    explicacion_en: "The programme used rhythm and music to guide movements (the Ronnie Gardiner Method). The results are promising but preliminary: only 30 people, no randomisation, and the treated group started out stronger."
  },
  {
    fecha: "2026-11-25",
    area: "Rehabilitación respiratoria",
    area_en: "Respiratory rehabilitation",
    titulo: "Rehabilitación en casa tras un ingreso por EPOC: no evita reingresos, pero calma la ansiedad",
    titulo_en: "Home rehab after a COPD hospital stay: no fewer readmissions, but less anxiety",
    resumen: "En un ensayo australiano con 157 personas con EPOC recién dadas de alta, empezar un programa de rehabilitación en casa en las dos primeras semanas (una visita de fisioterapia y llamadas semanales durante 8 semanas) no redujo los reingresos al año: 60% frente a 64% con la atención habitual, una diferencia que puede deberse al azar. Sí bajó la ansiedad y tres de cada cuatro participantes completaron el programa. Quienes lo terminaron mejoraron más en ahogo y calidad de vida, aunque esa comparación no es aleatorizada.",
    resumen_en: "In an Australian trial with 157 people with COPD just discharged from hospital, starting a home rehabilitation programme within two weeks (one physiotherapy home visit plus weekly phone calls for 8 weeks) did not reduce readmissions over a year: 60% versus 64% with usual care, a difference that may be due to chance. It did lower anxiety, and three in four participants completed the programme. Those who finished it improved more in breathlessness and quality of life, although that comparison is not randomised.",
    fuente: "European Respiratory Journal (Cox, Holland et al., ensayo aleatorizado early HomeBase, 2026)",
    url: "https://pubmed.ncbi.nlm.nih.gov/43057871",
    pregunta: "¿Qué mejoró claramente la rehabilitación en casa tras el alta por EPOC?",
    pregunta_en: "What did home rehabilitation after a COPD hospital stay clearly improve?",
    opciones: ["Los reingresos en el hospital","La supervivencia a un año","La función pulmonar en la espirometría","La ansiedad"],
    opciones_en: ["Hospital readmissions","One-year survival","Lung function on spirometry","Anxiety"],
    correcta: 3,
    explicacion: "La ansiedad bajó de forma significativa, pero los reingresos al año fueron parecidos en ambos grupos (60% frente a 64%). Las mejoras en ahogo y calidad de vida solo se vieron en quienes completaron el programa, en una comparación no aleatorizada.",
    explicacion_en: "Anxiety fell significantly, but one-year readmissions were similar in both groups (60% vs 64%). Gains in breathlessness and quality of life were only seen in those who completed the programme, in a non-randomised comparison."
  },
  {
    fecha: "2026-11-24",
    area: "Enfermería y cuidados",
    area_en: "Nursing and care",
    titulo: "Una enfermera que vigila los efectos secundarios ayuda a bajar la tensión más difícil",
    titulo_en: "A nurse who checks medication side effects helps lower hard-to-treat blood pressure",
    resumen: "Algunas personas siguen con la tensión alta pese a tomar varios fármacos, a menudo porque las pastillas les sientan mal y dejan de tomarlas bien. En un ensayo con 46 pacientes, quienes tuvieron 6-8 visitas con enfermería centradas en detectar y resolver esos efectos secundarios bajaron su tensión sistólica de 24 horas unos 17 mmHg en 6 meses, frente a unos 4 mmHg con la atención habitual. Es un estudio pequeño y sin cegamiento, así que hacen falta ensayos más grandes.",
    resumen_en: "Some people keep high blood pressure despite taking several drugs, often because the pills cause side effects and they stop taking them properly. In a trial with 46 patients, those who had 6-8 nurse visits focused on spotting and solving those side effects lowered their 24-hour systolic pressure by about 17 mmHg over 6 months, versus about 4 mmHg with usual care. It is a small, open-label study, so larger trials are needed.",
    fuente: "Journal of Clinical Hypertension (Ortega Díaz et al., ensayo aleatorizado, 2026)",
    url: "https://pubmed.ncbi.nlm.nih.gov/43061824",
    pregunta: "¿En qué se centraban las visitas de enfermería que ayudaron a bajar la tensión?",
    pregunta_en: "What did the nurse visits that helped lower blood pressure focus on?",
    opciones: ["En añadir más pastillas","En detectar y resolver los efectos secundarios de la medicación","En seguir una dieta sin nada de sal","En hacer ejercicio en grupo"],
    opciones_en: ["Adding more pills","Spotting and solving medication side effects","Following a completely salt-free diet","Doing group exercise"],
    correcta: 1,
    explicacion: "Las visitas buscaban los efectos secundarios poco reconocidos de los fármacos y los manejaban, lo que se asoció a una bajada mayor de la tensión de 24 horas. Es un ensayo pequeño (46 personas) y abierto.",
    explicacion_en: "The visits looked for under-recognised drug side effects and managed them, which was linked to a larger drop in 24-hour blood pressure. It is a small (46 people), open-label trial."
  },
  {
    fecha: "2026-11-23",
    area: "Metabólica y obesidad",
    area_en: "Metabolic health and obesity",
    titulo: "Entrenar la respiración mientras pedaleas da un extra a personas con obesidad",
    titulo_en: "Training your breathing while you pedal gives people with obesity an extra boost",
    resumen: "En un ensayo con 51 adultos con obesidad, dos programas de 10 semanas (tres días por semana) mejoraron por igual la distancia que caminaban en 6 minutos: unos 57-64 metros más que el grupo que no hizo ejercicio. Uno de los grupos usaba además un pequeño aparato que pone resistencia al inspirar mientras hacía el ejercicio aeróbico, y ese grupo ganó además fuerza en los músculos de la respiración y una mejor respuesta ventilatoria. Es un estudio pequeño de un solo centro, así que hacen falta ensayos más grandes.",
    resumen_en: "In a trial with 51 adults with obesity, two 10-week programmes (three days a week) improved the distance walked in 6 minutes equally: about 57-64 metres more than the group that did no exercise. One group also used a small device that adds resistance when breathing in during aerobic exercise, and that group additionally gained breathing-muscle strength and a better ventilatory response. It is a small single-centre study, so larger trials are needed.",
    fuente: "Archives of Physical Medicine and Rehabilitation (Yiğit et al., ensayo aleatorizado, 2026)",
    url: "https://consensus.app/papers/details/w:d8115c12-f219-4e2e-b3c1-c2835e06c4a3/",
    pregunta: "¿Qué beneficio extra tuvo el grupo que entrenó la respiración durante el ejercicio?",
    pregunta_en: "What extra benefit did the group that trained breathing during exercise get?",
    opciones: ["Perdió el doble de peso","Caminó el doble de distancia","Ganó fuerza en los músculos de la respiración","Dejó de necesitar medicación"],
    opciones_en: ["It lost twice as much weight","It walked twice as far","It gained strength in the breathing muscles","It no longer needed medication"],
    correcta: 2,
    explicacion: "Ambos programas mejoraron por igual la distancia caminada, pero solo el que añadía entrenamiento inspiratorio mejoró además la fuerza de los músculos respiratorios y la ventilación. Es un ensayo pequeño (51 personas).",
    explicacion_en: "Both programmes improved walking distance equally, but only the one adding inspiratory training also improved breathing-muscle strength and ventilation. It is a small trial (51 people)."
  },
  {
    fecha: "2026-11-22",
    area: "Geriatría y caídas",
    area_en: "Geriatrics and falls",
    titulo: "Un aviso en la historia clínica que receta ejercicio reduce las caídas de los mayores",
    titulo_en: "An alert in the medical record that prescribes exercise cuts falls in older adults",
    resumen: "En 22 centros de salud de Estados Unidos, casi 12.000 personas mayores de 65 años con riesgo de caerse participaron en un ensayo. En la mitad de los centros, el ordenador del médico sugería un programa de ejercicio a medida, la derivación al fisioterapeuta y materiales para el paciente; en esos centros hubo alrededor de un 9 % menos de caídas y un 6 % menos de lesiones por caídas. El efecto fue modesto, las caídas se contaron a partir de los registros médicos y solo uno de cada cinco pacientes recibió la receta de ejercicio.",
    resumen_en: "In 22 primary care practices in the United States, almost 12,000 people over 65 at risk of falling took part in a trial. In half of the practices, the doctor's computer suggested a tailored exercise programme, referral to a physiotherapist and patient materials; those practices had about 9% fewer falls and 6% fewer fall-related injuries. The effect was modest, falls were counted from medical records, and only about one in five patients actually received the exercise prescription.",
    fuente: "JAMA Network Open (Latham et al., ensayo eSTEPS, Mass General Brigham / UTMB, 2026)",
    url: "https://doi.org/10.1001/jamanetworkopen.2026.39240",
    pregunta: "¿Qué hacía la herramienta probada en el ensayo eSTEPS?",
    pregunta_en: "What did the tool tested in the eSTEPS trial do?",
    opciones: ["Ayudaba al médico a recetar ejercicio a medida desde la historia clínica","Avisaba a la familia cuando el mayor se caía en casa","Medía la fuerza con un reloj inteligente","Recetaba vitamina D a todos los mayores"],
    opciones_en: ["Helped the doctor prescribe tailored exercise from the medical record","Alerted the family when the older person fell at home","Measured strength with a smartwatch","Prescribed vitamin D to all older adults"],
    correcta: 0,
    explicacion: "La herramienta, integrada en la historia clínica electrónica, sugería ejercicio a medida, derivación a fisioterapia y materiales educativos. Las caídas bajaron alrededor de un 9 %, un efecto modesto.",
    explicacion_en: "The tool, built into the electronic health record, suggested tailored exercise, physiotherapy referral and educational materials. Falls dropped by about 9%, a modest effect."
  },
  {
    fecha: "2026-11-21",
    area: "Oncología",
    area_en: "Oncology",
    titulo: "Yoga y Pilates, los ejercicios que más alivian el cansancio que deja el cáncer",
    titulo_en: "Yoga and Pilates are the exercises that best ease cancer-related tiredness",
    resumen: "Un gran análisis de 166 ensayos con más de 14.000 pacientes comparó distintos tipos y cantidades de ejercicio frente al cansancio extremo que provoca el cáncer. Durante el tratamiento destacó el yoga, y en quienes ya lo habían terminado, el Pilates; caminar, el ejercicio aeróbico y combinar aeróbico con fuerza también ayudaron. Los autores advierten que los resultados son exploratorios y que la calidad de la evidencia va de muy baja a moderada.",
    resumen_en: "A large analysis of 166 trials with over 14,000 patients compared different types and amounts of exercise against the extreme tiredness caused by cancer. During treatment yoga stood out, and in people who had finished treatment, Pilates; walking, aerobic exercise and combining aerobic with strength work also helped. The authors warn the results are exploratory and the quality of evidence ranges from very low to moderate.",
    fuente: "Supportive Care in Cancer (Huang et al., metaanálisis en red dosis-respuesta, 2026)",
    url: "https://link.springer.com/article/10.1007/s00520-026-11515-y",
    pregunta: "Según el análisis, ¿qué ejercicio tuvo el mayor efecto sobre el cansancio en quienes ya habían terminado el tratamiento del cáncer?",
    pregunta_en: "According to the analysis, which exercise had the largest effect on tiredness in people who had finished cancer treatment?",
    opciones: ["Natación","Caminar","Levantar pesas","Pilates"],
    opciones_en: ["Swimming","Walking","Lifting weights","Pilates"],
    correcta: 3,
    explicacion: "En supervivientes que ya habían acabado el tratamiento, el mayor efecto fue para el Pilates (y el yoga durante el tratamiento). Son resultados exploratorios con evidencia de certeza muy baja a moderada.",
    explicacion_en: "In survivors who had finished treatment, the largest effect was for Pilates (and yoga during treatment). These are exploratory results with very low to moderate certainty of evidence."
  },
  {
    fecha: "2026-11-20",
    area: "Salud digital",
    area_en: "Digital health",
    titulo: "Rehabilitar la rodilla operada con una app en casa funciona casi igual que ir al hospital",
    titulo_en: "Rehabbing a replaced knee with a home app works almost as well as going to hospital",
    resumen: "Un ensayo piloto del Singapore General Hospital comparó, en 30 personas operadas de prótesis de rodilla, la rehabilitación en el hospital con un programa en el móvil que guiaba los ejercicios y avisaba al fisioterapeuta. A las 12 semanas, la velocidad al caminar fue prácticamente igual en ambos grupos y la adherencia fue parecida (alrededor del 80 %), aunque quienes fueron al hospital se mostraron algo más satisfechos. Es un estudio pequeño, con pacientes que se manejaban bien con la tecnología, así que hace falta confirmarlo en ensayos más grandes.",
    resumen_en: "A pilot trial at Singapore General Hospital compared, in 30 people after knee replacement, hospital-based rehabilitation with a phone programme that guided the exercises and alerted the physiotherapist. At 12 weeks, walking speed was practically the same in both groups and adherence was similar (around 80%), although those who went to hospital were somewhat more satisfied. It is a small study in fairly tech-savvy patients, so it needs confirming in larger trials.",
    fuente: "Annals, Academy of Medicine, Singapore (Chew, Pua et al., Singapore General Hospital, 2026)",
    url: "https://annals.edu.sg/automated-telemonitored-rehab/",
    pregunta: "En el ensayo, ¿en qué fueron mejor valorados los pacientes que hicieron la rehabilitación en el hospital?",
    pregunta_en: "In the trial, in what did patients who did rehabilitation in hospital score better?",
    opciones: ["En velocidad al caminar","En satisfacción con el programa","En número de complicaciones graves","En adherencia a los ejercicios"],
    opciones_en: ["Walking speed","Satisfaction with the programme","Number of serious complications","Adherence to the exercises"],
    correcta: 1,
    explicacion: "La velocidad al caminar y la adherencia fueron casi iguales, pero la satisfacción fue algo mayor en el grupo del hospital. Al ser un ensayo piloto con 30 personas, las conclusiones son preliminares.",
    explicacion_en: "Walking speed and adherence were almost the same, but satisfaction was somewhat higher in the hospital group. As a pilot trial with 30 people, the conclusions are preliminary."
  },
  {
    fecha: "2026-11-19",
    area: "Salud mental",
    area_en: "Mental health",
    titulo: "Hacer ejercicio antes de la terapia ayuda a la mente a sacarle más partido en la depresión",
    titulo_en: "Exercising before therapy helps the mind get more out of it in depression",
    resumen: "Un ensayo internacional con 120 adultos con depresión leve o moderada (Universidad de São Paulo y Universidad de Wisconsin-Madison, con la parte clínica en Berlín) probó 12 semanas de ejercicio y después 12 semanas de terapia cognitivo-conductual. Quienes entrenaron a mayor intensidad ganaron más forma física y más velocidad mental y atención, y las mejoras de memoria se consolidaron sobre todo durante la terapia posterior. Es un estudio pequeño en el que solo 74 personas completaron todas las fases, así que los resultados deben confirmarse.",
    resumen_en: "An international trial with 120 adults with mild to moderate depression (University of São Paulo and University of Wisconsin-Madison, with the clinical part in Berlin) tested 12 weeks of exercise followed by 12 weeks of cognitive behavioural therapy. Those who trained at higher intensity gained the most fitness, mental speed and attention, and memory gains were consolidated mainly during the therapy that followed. It is a small study in which only 74 people completed every phase, so the results need confirming.",
    fuente: "Mental Health and Physical Activity (Werneck et al., USP / UW-Madison, 2026; nota de prensa FAPESP)",
    url: "https://www.eurekalert.org/news-releases/1152330",
    pregunta: "Según el estudio, ¿cuándo se consolidaron sobre todo las mejoras de memoria?",
    pregunta_en: "According to the study, when were memory gains mainly consolidated?",
    opciones: ["En la primera semana de ejercicio","Solo en el grupo que no hizo ejercicio","Al dejar la medicación antidepresiva","Durante la terapia que siguió al ejercicio"],
    opciones_en: ["In the first week of exercise","Only in the group that did not exercise","When stopping antidepressant medication","During the therapy that followed the exercise"],
    correcta: 3,
    explicacion: "Las 12 semanas de ejercicio mejoraron la forma física y prepararon el terreno, pero las ganancias de memoria se afianzaron en la fase de terapia cognitivo-conductual. Es un ensayo pequeño y con muchos abandonos, así que hace falta confirmarlo.",
    explicacion_en: "The 12 weeks of exercise improved fitness and laid the groundwork, but memory gains took hold during the cognitive behavioural therapy phase. It is a small trial with many dropouts, so it needs confirming."
  },
  {
    fecha: "2026-11-18",
    area: "Pediatría",
    area_en: "Paediatrics",
    titulo: "Ejercicio aeróbico suave en casa ayuda a adolescentes a recuperarse antes de una conmoción",
    titulo_en: "Gentle aerobic exercise at home helps teens recover sooner from a concussion",
    resumen: "Un ensayo publicado en JAMA Pediatrics (Seattle Children's y otros centros de EE. UU.) incluyó a 210 chicos y chicas de 11 a 18 años con síntomas de conmoción que duraban semanas. Quienes hicieron ejercicio aeróbico suave en casa (caminar rápido o bici estática con pulsera de actividad y un entrenador por videollamada durante 6 semanas) mejoraron sus síntomas y su calidad de vida más rápido que quienes solo hicieron estiramientos. La ventaja se notó a los 3 meses pero desapareció a los 6, cuando ambos grupos estaban igual de bien.",
    resumen_en: "A trial published in JAMA Pediatrics (Seattle Children's and other US centres) included 210 young people aged 11 to 18 with concussion symptoms lasting weeks. Those who did gentle aerobic exercise at home (brisk walking or a stationary bike, with an activity tracker and a video-call coach for 6 weeks) improved their symptoms and quality of life faster than those who only stretched. The advantage was seen at 3 months but disappeared by 6 months, when both groups were doing equally well.",
    fuente: "JAMA Pediatrics (Chrisman et al., ensayo MSTEP, Seattle Children's, 2026)",
    url: "https://jamanetwork.com/journals/jamapediatrics/article-abstract/2855372",
    pregunta: "¿Qué encontró el ensayo en adolescentes con conmoción que hicieron ejercicio aeróbico suave?",
    pregunta_en: "What did the trial find in teens with concussion who did gentle aerobic exercise?",
    opciones: ["Empeoraron sus síntomas por esforzarse demasiado pronto","No hubo ninguna diferencia en ningún momento","Mejoraron más rápido que con estiramientos, sobre todo a los 3 meses","Necesitaron el doble de tiempo para volver al colegio"],
    opciones_en: ["Their symptoms got worse from exerting themselves too early","There was no difference at any time","They improved faster than with stretching, especially at 3 months","They needed twice as long to return to school"],
    correcta: 2,
    explicacion: "A los 3 meses, el grupo de ejercicio aeróbico tenía menos síntomas y mejor calidad de vida que el de estiramientos, sin efectos adversos. A los 6 meses ambos grupos se igualaron.",
    explicacion_en: "At 3 months, the aerobic exercise group had fewer symptoms and better quality of life than the stretching group, with no adverse events. By 6 months both groups had caught up."
  },
  {
    fecha: "2026-11-17",
    area: "Neurorrehabilitación",
    area_en: "Neurorehabilitation",
    titulo: "Moverse más de 8 horas a la semana se asocia a un Parkinson que avanza más despacio",
    titulo_en: "Over 8 hours of activity a week linked to slower Parkinson's progression",
    resumen: "Un estudio publicado en Neurology (Universidad de Cincinnati) siguió durante hasta siete años a 294 personas con Parkinson leve o moderado. Quienes hacían más de 8 horas semanales de actividad física (en casa, en el trabajo o en sus aficiones) apenas perdieron memoria y capacidad de pensar con los años, y sus síntomas de movimiento empeoraron menos que en quienes se movían 4 horas o menos. Ojo: es un estudio observacional con actividad autodeclarada, así que muestra una asociación, no prueba que el ejercicio frene la enfermedad.",
    resumen_en: "A study published in Neurology (University of Cincinnati) followed 294 people with mild to moderate Parkinson's for up to seven years. Those who did more than 8 hours of physical activity a week (at home, at work or in hobbies) showed almost no decline in memory and thinking over the years, and their movement symptoms worsened less than in those who moved 4 hours or less. Note: it is an observational study with self-reported activity, so it shows an association and does not prove that exercise slows the disease.",
    fuente: "Neurology (Ryu et al., University of Cincinnati, 2026)",
    url: "https://www.aan.com/PressRoom/Home/PressRelease/5370",
    pregunta: "En este estudio, ¿qué grupo mostró un deterioro más lento de la memoria y del movimiento?",
    pregunta_en: "In this study, which group showed slower decline in memory and movement?",
    opciones: ["Quienes hacían más de 8 horas semanales de actividad física", "Quienes hacían hasta 4 horas semanales", "Quienes solo tomaban medicación, sin moverse", "No hubo diferencias entre grupos"],
    opciones_en: ["Those doing over 8 hours of physical activity a week", "Those doing up to 4 hours a week", "Those who only took medication without moving", "There were no differences between groups"],
    correcta: 0,
    explicacion: "El grupo más activo (más de 8 h/semana) casi no perdió puntuación cognitiva y empeoró menos en movimiento. Es observacional: indica asociación, no causa.",
    explicacion_en: "The most active group (over 8 h/week) barely lost cognitive score and worsened less in movement. It is observational: it shows association, not cause."
  },
  {
    fecha: "2026-11-16",
    area: "Ejercicio y prevención",
    area_en: "Exercise and prevention",
    titulo: "Fútbol y balonmano activan más la formación de hueso que caminar o ir al gimnasio",
    titulo_en: "Football and handball boost bone building more than walking or gym workouts",
    resumen: "Un metaanálisis de la Universidad Semmelweis, publicado en Sports Medicine - Open, reunió 24 estudios con 1.238 adultos sanos y analizó marcadores en sangre de formación de hueso. Los deportes intensos con sprints, saltos y cambios de dirección, como el fútbol o el balonmano recreativos, elevaron esos marcadores hasta un 45 %, mientras que caminar, el aeróbic con step o la musculación habitual tuvieron efectos pequeños o nulos. Ojo: se midieron marcadores en sangre, no la densidad ósea ni las fracturas, así que aún no prueba que proteja frente a la osteoporosis.",
    resumen_en: "A meta-analysis from Semmelweis University, published in Sports Medicine - Open, pooled 24 studies with 1,238 healthy adults and looked at blood markers of bone formation. Intense sports with sprints, jumps and changes of direction, such as recreational football or handball, raised those markers by up to 45%, while walking, step aerobics or standard gym weight training had small or no effects. Note: the study measured blood markers, not bone density or fractures, so it does not yet prove protection against osteoporosis.",
    fuente: "Sports Medicine - Open (Barna et al., Semmelweis University, 2026)",
    url: "https://www.sciencedaily.com/releases/2026/11/261110042601.htm",
    pregunta: "Según este metaanálisis, ¿qué tipo de ejercicio activó más los marcadores de formación de hueso?",
    pregunta_en: "According to this meta-analysis, which type of exercise boosted bone-formation markers the most?",
    opciones: ["Caminar a paso tranquilo", "La musculación habitual en el gimnasio", "Deportes intensos con sprints y cambios de dirección", "Los estiramientos"],
    opciones_en: ["Walking at an easy pace", "Standard gym weight training", "Intense sports with sprints and changes of direction", "Stretching"],
    correcta: 2,
    explicacion: "El fútbol y el balonmano recreativos dieron las mayores subidas (hasta un 45 %). Pero se midieron marcadores en sangre, no densidad ósea ni fracturas.",
    explicacion_en: "Recreational football and handball produced the largest rises (up to 45%). But the study measured blood markers, not bone density or fractures."
  },
  {
    fecha: "2026-11-15",
    area: "Salud de la mujer",
    area_en: "Women's health",
    titulo: "Una app con entrenador personal reduce la diabetes del embarazo en mujeres de riesgo",
    titulo_en: "An app with a personal health coach cuts pregnancy diabetes in at-risk women",
    resumen: "Un ensayo clínico aleatorizado en Irlanda, Reino Unido, España y Australia, publicado en The Lancet Digital Health, incluyó a 865 embarazadas con mayor riesgo de diabetes gestacional. La mitad recibió, además de la atención habitual, asesoramiento personalizado por una app y sesiones con un coach sobre alimentación, actividad física y bienestar desde el embarazo hasta un año después del parto. Menos mujeres del grupo de la app desarrollaron diabetes gestacional, aunque al año del parto su peso medio no fue distinto al del otro grupo; pesarse a menudo se asoció a menos peso, pero eso es solo una asociación.",
    resumen_en: "A randomised clinical trial in Ireland, the UK, Spain and Australia, published in The Lancet Digital Health, enrolled 865 pregnant women at higher risk of gestational diabetes. Half received, on top of usual care, personalised app-based coaching and sessions with a health coach on diet, physical activity and wellbeing from pregnancy until one year after birth. Fewer women in the app group developed gestational diabetes, although one year after birth their average weight was no different from the other group; frequent self-weighing was linked to lower weight, but that is only an association.",
    fuente: "The Lancet Digital Health (ensayo Bump2Baby and Me, O'Reilly et al., University College Dublin, 2026)",
    url: "https://www.ucd.ie/research/news/2026/bump2babyandmeappandcoachingsignificantlyreducesdiabetesriskinpregnantwomen/",
    pregunta: "¿Qué consiguió el programa de la app con coach en las embarazadas de riesgo?",
    pregunta_en: "What did the app-and-coach programme achieve in at-risk pregnant women?",
    opciones: ["Que adelgazaran mucho más al año del parto", "Que menos mujeres desarrollaran diabetes gestacional", "Que no necesitaran ir a sus revisiones", "Que tuvieran más complicaciones"],
    opciones_en: ["Much greater weight loss one year after birth", "Fewer women developed gestational diabetes", "No need to attend their check-ups", "More complications"],
    correcta: 1,
    explicacion: "Hubo menos casos de diabetes gestacional en el grupo de la app, pero el peso al año del parto fue similar en ambos grupos. Las cifras exactas se conocerán en el artículo completo.",
    explicacion_en: "There were fewer cases of gestational diabetes in the app group, but weight one year after birth was similar in both groups. Exact figures are in the full paper."
  },
  {
    fecha: "2026-11-14",
    area: "Deporte y lesiones",
    area_en: "Sports and injuries",
    titulo: "Hacer ejercicio tras operarte del ligamento cruzado mejora la rodilla y no la desgasta",
    titulo_en: "Exercising after ACL surgery improves the knee without wearing it out",
    resumen:
      "Un ensayo clínico aleatorizado australiano publicado en Annals of Internal Medicine incluyó a 184 adultos de 18 a 40 años que seguían con molestias en la rodilla entre uno y tres años después de operarse del ligamento cruzado anterior. " +
      "Quienes hicieron un programa de ejercicio de 4 meses supervisado por fisioterapeutas, junto con educación, ganaron fuerza y refirieron menos dolor y mejor calidad de vida que quienes solo recibieron una intervención educativa mínima. " +
      "No hubo señales de que el ejercicio dañara el cartílago, aunque el estudio todavía no permite saber si previene la artrosis a largo plazo.",
    resumen_en:
      "An Australian randomised clinical trial published in Annals of Internal Medicine included 184 adults aged 18 to 40 who still had knee symptoms one to three years after anterior cruciate ligament reconstruction. " +
      "Those who completed a 4-month physiotherapist-supervised exercise programme with education gained strength and reported less pain and better quality of life than those who received only a minimal educational intervention. " +
      "There was no sign that the exercise damaged knee cartilage, although the trial cannot yet tell whether it prevents osteoarthritis in the long term.",
    fuente: "Annals of Internal Medicine (Culvenor et al., La Trobe University, 2026)",
    url: "https://www.sciencedaily.com/releases/2026/11/261112025538.htm",
    pregunta: "¿Qué observaron en quienes hicieron el programa de ejercicio tras la operación de rodilla?",
    pregunta_en: "What was seen in people who did the exercise programme after knee surgery?",
    opciones: ["El cartílago se desgastó más", "Tuvieron que volver a operarse", "No mejoraron en nada", "Ganaron fuerza y tenían menos dolor, sin dañar el cartílago"],
    opciones_en: ["Their cartilage wore down faster", "They needed surgery again", "They did not improve at all", "They gained strength and had less pain, without cartilage damage"],
    correcta: 3,
    explicacion: "El programa supervisado mejoró fuerza, dolor y calidad de vida sin indicios de daño en el cartílago. Lo que aún no se sabe es si evita la artrosis a largo plazo.",
    explicacion_en: "The supervised programme improved strength, pain and quality of life with no sign of cartilage damage. Whether it prevents osteoarthritis in the long term is still unknown."
  },
  {
    fecha: "2026-11-13",
    area: "Rehabilitación cardiaca",
    area_en: "Cardiac rehabilitation",
    titulo: "Empezar a moverse en el hospital tras una insuficiencia cardiaca mejora lo que caminas",
    titulo_en: "Starting to exercise in hospital after heart failure improves how far you can walk",
    resumen:
      "Un metaanálisis de 12 ensayos clínicos publicado en Scientific Reports reunió estudios en los que personas ingresadas por insuficiencia cardiaca aguda empezaron ejercicio supervisado ya durante la hospitalización. " +
      "Quienes lo hicieron caminaron de media unos 54 metros más en la prueba de 6 minutos que quienes recibieron la atención habitual, y su calidad de vida también tendió a mejorar. " +
      "Los autores califican la certeza de la evidencia como baja, y no hay datos concluyentes sobre si reduce los reingresos o la mortalidad.",
    resumen_en:
      "A meta-analysis of 12 clinical trials published in Scientific Reports pooled studies in which people admitted for acute heart failure started supervised exercise while still in hospital. " +
      "Those who did walked on average about 54 metres more in the 6-minute walk test than those receiving usual care, and their quality of life also tended to improve. " +
      "The authors rate the certainty of the evidence as low, and the data on readmissions or mortality are inconclusive.",
    fuente: "Scientific Reports (Zhang et al., 2026)",
    url: "https://www.nature.com/articles/s41598-026-78168-z",
    pregunta: "¿Qué mejoró en quienes empezaron ejercicio durante el ingreso por insuficiencia cardiaca?",
    pregunta_en: "What improved in people who started exercise during their heart failure admission?",
    opciones: ["Se redujo claramente la mortalidad", "Dejaron de necesitar medicación", "Caminaron más metros en 6 minutos", "Ya no volvieron al hospital"],
    opciones_en: ["Mortality clearly fell", "They no longer needed medication", "They walked more metres in 6 minutes", "They never returned to hospital"],
    correcta: 2,
    explicacion: "La mejora clara fue en la prueba de marcha de 6 minutos: unos 54 metros más de media. Sobre reingresos y mortalidad los datos no son concluyentes, y la certeza global es baja.",
    explicacion_en: "The clear improvement was in the 6-minute walk test: about 54 metres more on average. Data on readmissions and mortality are inconclusive, and overall certainty is low."
  },
  {
    fecha: "2026-11-12",
    area: "Metabólica y obesidad",
    area_en: "Metabolism and obesity",
    titulo: "Levantar pesas mientras tomas fármacos para adelgazar protege tu músculo y tu fuerza",
    titulo_en: "Lifting weights while on weight-loss drugs protects your muscle and strength",
    resumen:
      "Un ensayo de la Universidad de Australia Occidental siguió durante 40 semanas a 120 personas de 50 a 70 años con obesidad que tomaban tirzepatida, un fármaco para adelgazar. " +
      "La mitad hizo tres sesiones semanales de ejercicio de fuerza: todos perdieron unos 22 kilos, pero quienes entrenaron perdieron un 25 % menos de masa magra y ganaron un 10 % de fuerza, mientras que los demás perdieron un 10 %. " +
      "No incluyó a personas con diabetes tipo 2 y la farmacéutica donó el medicamento, aunque no participó en el diseño ni en el análisis.",
    resumen_en:
      "A University of Western Australia trial followed 120 people aged 50 to 70 with obesity who were taking tirzepatide, a weight-loss drug, for 40 weeks. " +
      "Half did three resistance training sessions a week: everyone lost about 22 kilos, but those who trained lost 25% less lean mass and gained 10% in strength, while the others lost 10%. " +
      "People with type 2 diabetes were not included, and the manufacturer donated the drug, although it was not involved in the design or analysis.",
    fuente: "Nature Medicine (T-REx, University of Western Australia)",
    url: "https://www.uwa.edu.au/news/article/2026/november/resistance-training-key-to-maintaining-muscle-function-during-glp1-weight-loss",
    pregunta: "¿Qué cambió en quienes hicieron ejercicio de fuerza mientras tomaban tirzepatida?",
    pregunta_en: "What changed in people who did resistance training while taking tirzepatide?",
    opciones: ["Ganaron fuerza y perdieron menos músculo", "Perdieron el doble de peso", "Dejaron de necesitar el fármaco", "No hubo ninguna diferencia"],
    opciones_en: ["They gained strength and lost less muscle", "They lost twice as much weight", "They no longer needed the drug", "There was no difference at all"],
    correcta: 0,
    explicacion: "Ambos grupos perdieron un peso parecido, pero el grupo que entrenó fuerza perdió un 25 % menos de masa magra y ganó un 10 % de fuerza. Solo se estudiaron personas de 50 a 70 años sin diabetes tipo 2.",
    explicacion_en: "Both groups lost similar weight, but the strength-training group lost 25% less lean mass and gained 10% in strength. Only people aged 50 to 70 without type 2 diabetes were studied."
  },
  {
    fecha: "2026-11-11",
    area: "Rehabilitación cardiaca",
    area_en: "Cardiac rehabilitation",
    titulo: "El yoga como rehabilitación mejora la vida diaria de personas con insuficiencia cardiaca",
    titulo_en: "Yoga-based cardiac rehab improves daily life for people with heart failure",
    resumen:
      "Un ensayo en 16 hospitales de la India con unas 3.500 personas con insuficiencia cardiaca comparó un programa de yoga (20 sesiones supervisadas en tres meses, más práctica en casa y educación) con la atención habitual reforzada. " +
      "Quienes hicieron yoga ganaron calidad de vida y caminaron de media unos 25 metros más en la prueba de 6 minutos, aunque no tuvieron menos muertes, ingresos ni ictus. " +
      "Son resultados preliminares, presentados en el congreso de la American Heart Association y aún no publicados en una revista; además, el grupo de yoga tuvo muchas más sesiones de contacto que el grupo control.",
    resumen_en:
      "A trial in 16 hospitals in India with about 3,500 people with heart failure compared a yoga programme (20 supervised sessions over three months, plus home practice and education) with enhanced usual care. " +
      "People in the yoga group gained quality of life and walked about 25 metres further on average in the 6-minute walk test, although they did not have fewer deaths, hospital admissions or strokes. " +
      "The results are preliminary, presented at the American Heart Association meeting and not yet published in a journal; the yoga group also had many more contact sessions than the control group.",
    fuente: "AHA Scientific Sessions 2026 (American Heart Association Newsroom)",
    url: "https://newsroom.heart.org/news/yoga-based-cardiac-rehab-improved-quality-of-life-in-people-living-with-heart-failure",
    pregunta: "¿Qué mejoró con el programa de yoga en personas con insuficiencia cardiaca?",
    pregunta_en: "What improved with the yoga programme in people with heart failure?",
    opciones: ["Redujo a la mitad las muertes", "Curó la insuficiencia cardiaca", "Eliminó la necesidad de medicación", "La calidad de vida y la distancia caminada"],
    opciones_en: ["It halved the number of deaths", "It cured heart failure", "It removed the need for medication", "Quality of life and walking distance"],
    correcta: 3,
    explicacion: "El yoga mejoró la calidad de vida y la distancia caminada en 6 minutos, pero no redujo muertes, ingresos ni ictus. Son datos preliminares de un congreso, sin publicar aún en una revista.",
    explicacion_en: "Yoga improved quality of life and 6-minute walking distance, but did not reduce deaths, hospital admissions or strokes. These are preliminary conference data, not yet published in a journal."
  },
  {
    fecha: "2026-11-10",
    area: "Salud de la mujer",
    area_en: "Women's health",
    titulo: "Moverse en la menopausia mejora el ánimo y la calidad de vida",
    titulo_en: "Staying active during menopause lifts mood and quality of life",
    resumen:
      "Una revisión del University College London, publicada en la revista Menopause, reunió 12 ensayos clínicos con más de 1.000 mujeres en la perimenopausia o al inicio de la posmenopausia. " +
      "Las actividades aeróbicas, como caminar, bailar o hacer zumba, fueron las que más redujeron los síntomas depresivos y mejoraron la calidad de vida, mientras que el yoga, el taichí o el pilates mejoraron sobre todo el bienestar psicológico. " +
      "Los propios autores avisan de que muchos ensayos eran pequeños, muy distintos entre sí y con riesgo de sesgo, así que hacen falta estudios mejores.",
    resumen_en:
      "A review led by University College London, published in the journal Menopause, pooled 12 clinical trials involving more than 1,000 women in perimenopause or early postmenopause. " +
      "Aerobic activities such as walking, dancing or Zumba did the most to reduce depressive symptoms and improve quality of life, while yoga, tai chi or Pilates mainly improved psychological wellbeing. " +
      "The authors caution that many trials were small, very different from one another and at risk of bias, so better studies are needed.",
    fuente: "Menopause (vía News-Medical / UCL)",
    url: "https://news-medical.net/news/20261013/Exercise-boosts-psychological-wellbeing-for-menopausal-women.aspx",
    pregunta: "Según la revisión, ¿qué tipo de actividad redujo más los síntomas depresivos durante la menopausia?",
    pregunta_en: "According to the review, which type of activity did the most to reduce depressive symptoms during menopause?",
    opciones: ["Solo estiramientos suaves", "Ninguna actividad tuvo efecto", "Actividades aeróbicas como caminar o bailar", "Levantar pesas muy pesadas"],
    opciones_en: ["Gentle stretching only", "No activity had any effect", "Aerobic activities such as walking or dancing", "Lifting very heavy weights"],
    correcta: 2,
    explicacion: "Las actividades aeróbicas fueron las que más redujeron los síntomas depresivos y mejoraron la calidad de vida; el yoga o el taichí ayudaron sobre todo al bienestar psicológico. Aun así, los ensayos eran pocos y de calidad desigual.",
    explicacion_en: "Aerobic activities did the most to reduce depressive symptoms and improve quality of life; yoga or tai chi mainly helped psychological wellbeing. Even so, the trials were few and of uneven quality."
  },
  {
    fecha: "2026-11-09",
    area: "Obesidad y dolor articular",
    area_en: "Obesity and joint pain",
    titulo: "Un fármaco experimental para adelgazar alivia el dolor de rodilla por artrosis",
    titulo_en: "An experimental weight-loss drug eases knee osteoarthritis pain",
    resumen:
      "Dos ensayos clínicos con más de 1.000 adultos con obesidad o sobrepeso y artrosis de rodilla, publicados en el New England Journal of Medicine, probaron la retatrutida, un fármaco inyectable semanal aún no aprobado. " +
      "Tras más de un año, quienes la recibieron perdieron hasta un 20-25 % de su peso y cerca de dos tercios redujeron su dolor de rodilla al menos a la mitad, frente a algo menos de 4 de cada 10 con placebo. " +
      "Los efectos secundarios digestivos fueron frecuentes, los ensayos los financió el fabricante y no se estudió si el fármaco frena el desgaste de la articulación.",
    resumen_en:
      "Two clinical trials in more than 1,000 adults with obesity or overweight and knee osteoarthritis, published in the New England Journal of Medicine, tested retatrutide, a weekly injectable drug that is not yet approved. " +
      "After more than a year, people on the drug lost up to 20-25% of their body weight and about two in three cut their knee pain at least in half, compared with just under four in ten on placebo. " +
      "Digestive side effects were common, the trials were funded by the manufacturer, and they did not test whether the drug slows joint damage.",
    fuente: "New England Journal of Medicine (vía Rheumatology Live)",
    url: "https://www.rheum-live.com/view/retatrutide-reduces-knee-osteoarthritis-pain-in-triumph-4-and-triumph-1-oa",
    pregunta: "En los ensayos con retatrutida, ¿qué proporción aproximada de participantes redujo su dolor de rodilla al menos a la mitad?",
    pregunta_en: "In the retatrutide trials, roughly what share of participants cut their knee pain at least in half?",
    opciones: ["Cerca de 1 de cada 10", "Cerca de 2 de cada 3", "Prácticamente todos", "Los mismos que con placebo"],
    opciones_en: ["About 1 in 10", "About 2 in 3", "Almost everyone", "The same as with placebo"],
    correcta: 1,
    explicacion: "Alrededor de dos tercios de quienes recibieron el fármaco redujeron su dolor al menos a la mitad, frente a algo menos de 4 de cada 10 con placebo. Aun así, el fármaco no está aprobado y los ensayos los financió el fabricante.",
    explicacion_en: "About two in three people on the drug cut their pain at least in half, compared with just under four in ten on placebo. Still, the drug is not approved and the trials were funded by the manufacturer.",
  },
  {
    fecha: "2026-11-06",
    area: "Ejercicio y prevención",
    area_en: "Exercise and prevention",
    titulo: "Unos minutos de esfuerzo intenso pesan más que muchas horas tranquilas",
    titulo_en: "A few minutes of hard effort may count more than hours of easy movement",
    resumen:
      "Un estudio publicado en el European Heart Journal analizó los datos de pulsera de actividad de más de 96.000 adultos del UK Biobank. " +
      "Quienes hacían algo más del 4 % de su actividad diaria a intensidad vigorosa tenían entre un 29 % y un 61 % menos riesgo de ocho enfermedades crónicas y de muerte prematura, " +
      "incluso con el mismo volumen total de movimiento. Es un estudio observacional: muestra una asociación, no demuestra causa.",
    resumen_en:
      "A study in the European Heart Journal analysed wrist-tracker data from more than 96,000 UK Biobank adults. " +
      "Those who did just over 4% of their daily activity at vigorous intensity had a 29% to 61% lower risk of eight chronic diseases and premature death, " +
      "even with the same total amount of movement. It is an observational study: it shows an association, not cause and effect.",
    fuente: "European Heart Journal (vía Men's Journal)",
    url: "https://www.mensjournal.com/health/scientists-studied-96000-adults-and-found-a-surprising-exercise-longevity-benefit",
    pregunta: "Con el mismo movimiento total al día, ¿qué se asoció a menos riesgo de enfermedades crónicas en este estudio?",
    pregunta_en: "With the same total daily movement, what was linked to a lower risk of chronic disease in this study?",
    opciones: ["Caminar más horas a ritmo suave", "Dedicar una pequeña parte de la actividad a esfuerzo vigoroso", "Concentrar todo el ejercicio en el fin de semana", "Dormir más de nueve horas"],
    opciones_en: ["Walking more hours at an easy pace", "Spending a small share of activity at vigorous effort", "Doing all exercise at the weekend", "Sleeping more than nine hours"],
    correcta: 1,
    explicacion: "Quienes hacían algo más del 4 % de su actividad a intensidad vigorosa tenían entre un 29 % y un 61 % menos riesgo. Es un estudio observacional: muestra una asociación, no demuestra causa.",
    explicacion_en: "People who did just over 4% of their activity at vigorous intensity had a 29% to 61% lower risk. It is an observational study: it shows an association, not cause and effect.",
  },
];
