const SKILL_ALIASES = {

// # Languages
"python": "python",
"pyhton": "python",
"java": "java",
"javascript": "javascript",
"javascrpit": "javascript",
"js": "javascript",
"typescript": "typescript",
"typescrpit": "typescript",
"c++": "cpp",
"cpp": "cpp",
"r": "r",
"kotlin": "kotlin",

// # ML / Data
"machinelearning": "machine_learning",
"machine learning": "machine_learning",
"ml": "machine_learning",
"sklearn": "machine_learning",

"deeplearning": "deep_learning",
"deep learning": "deep_learning",
"deep-learning": "deep_learning",

"tensorflow": "tensorflow",
"pytorch": "pytorch",
"keras": "keras",
"nlp": "nlp",
"bert": "bert",
"xgboost": "xgboost",

"feature engineering": "feature_engineering",

"statistics": "statistics",
"stats": "statistics",

"regression": "regression",
"clustering": "clustering",

"data-viz": "data_visualization",
"data visualization": "data_visualization",
"data viz": "data_visualization",
"matplotlib": "data_visualization",
"tableau": "data_visualization",
"power-bi": "data_visualization",
"power bi": "data_visualization",
"powerbi": "data_visualization",

"pandas": "pandas",
"numpy": "numpy",

// # Web Frontend
"react": "react",
"reacts": "react",
"reactjs": "react",

"vue": "vue",
"vue.js": "vue",
"vuejs": "vue",

"redux": "redux",
"tailwind": "tailwind",

"html/css": "html_css",
"html css": "html_css",
"html": "html_css",
"css": "html_css",

"jest": "jest",
"graphql": "graphql",

// # Backend
"node.js": "nodejs",
"nodejs": "nodejs",
"node js": "nodejs",

"flask": "flask",

"spring boot": "spring_boot",
"springboot": "spring_boot",

"rest api": "rest_api",
"rest": "rest_api",
"restapi": "rest_api",

"microservices": "microservices",

// # Databases
"sql": "sql",
"mysql": "mysql",
"mysq": "mysql",

"postgresql": "postgresql",
"postgres": "postgresql",

"mongodb": "mongodb",
"redis": "redis",

// # DevOps
"docker": "docker",

"kubernetes": "kubernetes",
"kubernates": "kubernetes",
"k8s": "kubernetes",

"ci/cd": "ci_cd",
"cicd": "ci_cd",
"ci cd": "ci_cd",

"aws": "aws",

// # Mobile
"android": "android",
"firebase": "firebase",

// # CS Fundamentals
"algorithms": "algorithms",
"algoritms": "algorithms",

"data structure": "data_structures",
"data structures": "data_structures",

"competitive programming": "competitive_programming",

// # Design
"ui/ux": "ui_ux",
"ui ux": "ui_ux",

"figma": "figma"

};



// =========================
// RESUME DATA
// =========================

const resumes = [

{
    id: 1,
    name: "Arjun Sharma",
    skills: "Python, MachineLearning, SQL, pandas, numpy, Deep-learning"
},

{
    id: 2,
    name: "Priya Nair",
    skills: "JavaScript, React, NodeJS, MongoDB, REST API, HTML/CSS"
},

{
    id: 3,
    name: "Rahul Gupta",
    skills: "Java, Spring Boot, MySQL, Microservices, Docker, Kubernetes"
}

];

// =========================
// JOB DESCRIPTION DATA
// =========================

const jdData = [

{
    id: 1,
    role: "ML Engineer",
    skills: "Python, MachineLearning, Deep-learning, TensorFlow, pandas"
},

{
    id: 2,
    role: "Senior Full-Stack Developer",
    skills: "JavaScript, React, NodeJS, MongoDB, REST API, Docker"
},

{
    id: 3,
    role: "Backend Engineer",
    skills: "Java, Spring Boot, MySQL, Microservices, Kubernetes"
}

];



// =========================
// NORMALIZATION FUNCTION
// =========================

function normalizeSkills(skillString) {

    skillString = skillString.toLowerCase();

    let tokens = skillString.split(",");

    tokens = tokens.map(skill => skill.trim());

    let normalized = [];

    for (let token of tokens) {

        // discard empty tokens
        if (token.length === 0) {
            continue;
        }

        // keep only known aliases
        if (SKILL_ALIASES[token]) {

            normalized.push(SKILL_ALIASES[token]);

        }

    }

    // deduplicate
    normalized = [...new Set(normalized)];

    return normalized;
}



// =========================
// NORMALIZE ALL RESUMES
// =========================

const normalizedResumes = resumes.map(resume => {

    return {

        id: resume.id,
        name: resume.name,
        skills: normalizeSkills(resume.skills)

    };

});

// =========================
// NORMALIZE ALL JOB DESCRIPTIONS
// =========================

const normalizedJDs = jdData.map(jd => {

    return {

        id: jd.id,
        role: jd.role,
        skills: normalizeSkills(jd.skills)

    };

});



// =========================
// BUILD VOCABULARY
// =========================

function buildVocabulary(normalizedResumes) {

    const vocabularySet = new Set();

    for (let resume of normalizedResumes) {

        for (let skill of resume.skills) {

            vocabularySet.add(skill);

        }

    }

    let vocabulary = [...vocabularySet];

    vocabulary.sort();

    return vocabulary;
}



// =========================
// CREATE VOCABULARY
// =========================

const vocabulary = buildVocabulary(normalizedResumes);


function computeDF(normalizedResumes, vocabulary) {

    const df = {};

    // initialize all skills
    for (let skill of vocabulary) {

        df[skill] = 0;

    }

    // count resumes containing skill
    for (let resume of normalizedResumes) {

        for (let skill of resume.skills) {

            df[skill]++;

        }

    }

    return df;
}

const df = computeDF(normalizedResumes, vocabulary);

console.log(df);


function computeIDF(df, normalizedResumes, vocabulary) {

    const N = normalizedResumes.length;

    const idf = {};

    for (let skill of vocabulary) {

        idf[skill] = Math.log(N / df[skill]);

    }

    return idf;
}

const idf = computeIDF(df, normalizedResumes, vocabulary);


function buildResumeVector(resume, vocabulary, idf) {

    const totalSkills = resume.skills.length;

    const vector = [];

    for (let skill of vocabulary) {

        if (resume.skills.includes(skill)) {

            const tf = 1 / totalSkills;

            const tfidf = tf * idf[skill];

            vector.push(tfidf);

        }

        else {

            vector.push(0);

        }

    }

    return vector;
}

const resumeVectors = normalizedResumes.map(resume => {

    return {

        name: resume.name,

        vector: buildResumeVector(
            resume,
            vocabulary,
            idf
        )

    };

});


function buildJDVector(jd, vocabulary) {

    const vector = [];

    for (let skill of vocabulary) {

        if (jd.skills.includes(skill)) {

            vector.push(1);

        }

        else {

            vector.push(0);

        }

    }

    return vector;
}

const jdVectors = normalizedJDs.map(jd => {

    return {

        role: jd.role,

        vector: buildJDVector(
            jd,
            vocabulary
        )

    };

});

function cosineSimilarity(vectorA, vectorB) {

    let dotProduct = 0;

    for (let i = 0; i < vectorA.length; i++) {

        dotProduct += vectorA[i] * vectorB[i];

    }

    let magnitudeA = 0;

    for (let value of vectorA) {

        magnitudeA += value * value;

    }

    magnitudeA = Math.sqrt(magnitudeA);

    let magnitudeB = 0;

    for (let value of vectorB) {

        magnitudeB += value * value;

    }

    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) {

        return 0;

    }

    return dotProduct / (magnitudeA * magnitudeB);
}
function rankCandidates(jdVectors, resumeVectors) {

    for (let index = 0; index < jdVectors.length; index++) {

        const jd = jdVectors[index];

        const scores = [];

        for (let resume of resumeVectors) {

            const similarity = cosineSimilarity(
                resume.vector,
                jd.vector
            );

            scores.push({
                name: resume.name,
                score: similarity
            });

        }

        // sort by score descending
        // alphabetical tie-breaking
        scores.sort((a, b) => {

            if (b.score === a.score) {

                return a.name.localeCompare(b.name);

            }

            return b.score - a.score;

        });

        // take top 3 candidates
        const top3 = scores.slice(0, 3);

        // format exactly as required
        const finalOutput = top3.map(candidate => {

            return `${candidate.name}(${candidate.score.toFixed(2)})`;

        }).join(", ");

        // FINAL REQUIRED FORMAT
        console.log(`JD-${index + 1}: ${finalOutput}`);

    }

}

rankCandidates(jdVectors, resumeVectors);


// console.log("NORMALIZED RESUMES:\n");

// console.log(normalizedResumes);

// console.log("\nVOCABULARY:\n");

// console.log(vocabulary);

// console.log("df",df);

// console.log("idf",idf);

// console.log(resumeVectors);


// console.log(jdVectors);
// console.log(`\n===== ${jd.role} =====`);

// console.log(
//  `${i + 1}. ${scores[i].name} (${scores[i].score.toFixed(2)})`
// );

