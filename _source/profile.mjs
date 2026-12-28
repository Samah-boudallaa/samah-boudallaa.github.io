// Each translated field is [fr, en]. Use a plain string for shared names.
export const person = {
  name: "Samah Boudallaa",
  email: "samahboudallaa@gmail.com",
  github: "https://github.com/Samah-boudallaa",
  linkedin: "https://www.linkedin.com/in/samah-boudallaa-92409a329",
  origin: "https://samah-boudallaa.github.io/",
  role: ["Étudiante en Data Science", "Data Science student"],
  availability: ["Disponible pour un stage", "Open to internships"],
  intro: [
    "Après un DUT en ingénierie des données, je poursuis un Bachelor en Data Science à l’EST Kelâa des Sraghna. Je construis des pipelines de données et des modèles de machine learning, puis je mesure leurs performances.",
    "I’m studying for a bachelor’s in Data Science at EST Kelâa des Sraghna after a DUT in Data Engineering. I build data pipelines and machine learning models, then measure how they perform."
  ],
  meta: [
    "Portfolio de Samah Boudallaa, étudiante en Data Science à l’Université Cadi Ayyad. Projets de data engineering, machine learning et IA appliquée, études de cas et stages.",
    "Samah Boudallaa, Data Science student at Cadi Ayyad University. Explore data engineering, machine learning and applied AI projects, case studies and internships."
  ]
};
const school = ["EST Kelâa des Sraghna · Université Cadi Ayyad", "EST Kelâa des Sraghna · Cadi Ayyad University"];
export const studies = [
  {date:"2026 – 2027",current:true,title:["Bachelor en Data Science","Bachelor’s in Data Science"],place:school,
   text:["Big Data, architecture cloud, objets connectés et analyse web.", "Big data, cloud architecture, connected devices and web analytics."]},
  {date:"2024 – 2026",title:["DUT en Ingénierie des Données","DUT in Data Engineering"],place:school,
   text:["Mention Bien. Projet de fin d’études en équipe sur le traitement de flux IoT.","Graduated with honours. Team capstone on processing IoT streams."]},
  {date:"2024",title:["Baccalauréat scientifique","Scientific Baccalaureate"],place:"Lycée Al Maghreb Al Arabi",
   text:["Mention Très Bien.","Graduated with high honours."]}
];
export const jobs = [
  {date:["Juin – août 2026","Jun – Aug 2026"], title:["Stage en Data & BI","Data & BI intern"],place:"Groupe A. Lazrak Immobilier · Casablanca",
   text:["J’ai testé un simulateur budgétaire sur plusieurs projets immobiliers pour repérer les mélanges de données entre dossiers. J’ai documenté les anomalies et intégré une formule de calcul des décaissements au business plan.","I tested a budgeting simulator on several real estate projects to spot data carried over between files. I documented the issues and added a cash-out calculation to the business plan."]},
  {date:["Avril – juin 2026","Apr – Jun 2026"],title:["Stage en Data Engineering & IA","Data Engineering & AI intern"],place:"D-Business Consulting · Casablanca",
   text:["J’ai développé NexaDecide, du chargement des données SQL Server à l’interface Streamlit, avec un cache DuckDB et une API pour consulter les indicateurs commerciaux.","I built NexaDecide, from loading SQL Server data to designing the Streamlit interface, with a DuckDB cache and an API for sales metrics."]},
  {date:["Juil. – août 2025","Jul – Aug 2025"],title:["Stage en développement web","Web development intern"],
   place:["Municipalité de Kelâa des Sraghna","Municipality of Kelâa des Sraghna"],
   text:["J’ai modélisé le suivi des lotissements en UML puis développé GestLotissement avec Flask et MySQL pour remplacer le suivi sur papier.","I modelled the land subdivision workflow in UML and built GestLotissement with Flask and MySQL to replace paper tracking."]}
];
// Add rows for competitions or publications using the same title / place / date format.
export const credentials = [
  {title:"Data Visualization with Power BI",place:"Great Learning"},
  {title:"Generative AI Essentials",place:"Microsoft & JA Worldwide"},
  {title:"NLP & Text Mining",place:"Simplilearn"}
];
export const activities = [
  {title:"Jeunes Leaders Marocains",date:"2024 – 2026", place:["Bénévole, cellule communication","Volunteer, communications team"]}
];
export const languages = [
  ["Arabe · langue maternelle","Arabic · native"],["Anglais · C1","English · C1"],["Français · B2","French · B2"],
  ["Espagnol et allemand · débutante","Spanish and German · beginner"]
];
export const skills = [
  {title:["Pipelines et stockage","Pipelines and storage"], tools:"Python, SQL, Kafka, DuckDB, Parquet, SQL Server", project:"smart-data-pipeline"},
  {title:["Modélisation et IA","Modelling and AI"], tools:"Pandas, scikit-learn, Isolation Forest, RAG, Mistral AI", project:"nexadecide"},
  {title:["Applications et visualisation","Applications and visualisation"], tools:"FastAPI, Flask, Streamlit, Plotly, MySQL", project:"graphgen"},
  {title:["Tests et supervision","Testing and monitoring"], tools:"pytest, GitHub Actions, Docker Compose, Prometheus, Grafana", project:"smart-data-pipeline"},
  {title:["Programmation système","Systems programming"],tools:"C17, CMake, CTest, Git",project:"streamforge"},
  {title:["Travaux pratiques","Coursework and labs"],tools:"Java, C++, R, Spark, Hadoop, MongoDB, Power BI", note:["Cours et TP","Coursework"]},
  {title:["Cloud et infrastructure","Cloud and infrastructure"],tools:"AWS, Azure, IoT",note:["Notions de base","Foundations"]},
  {title:["MLOps et AIOps","MLOps and AIOps"],tools:["MLflow, suivi de dérive, CI/CD de modèles, Kubernetes","MLflow, drift monitoring, model CI/CD, Kubernetes"],note:["En apprentissage","Learning"]}
];
