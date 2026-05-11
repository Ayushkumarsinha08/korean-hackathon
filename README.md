# Resume Skill Matcher

A resume-to-job-description matching system that uses **TF-IDF vectorization** and **cosine similarity** to rank candidates based on their skill alignment with job requirements.

## Features

- **Skill Normalization**: Handles typos and aliases (e.g., "pyhton" → "python", "js" → "javascript")
- **TF-IDF Vectorization**: Converts skills into numerical vectors for comparison
- **Cosine Similarity Scoring**: Calculates similarity between candidate profiles and job descriptions
- **Candidate Ranking**: Automatically ranks top 3 candidates for each job position

## How It Works

### 1. Data Input
- **Resumes**: Candidate profiles with names and skills
- **Job Descriptions**: Job roles with required skills

### 2. Normalization
All skills are:
- Converted to lowercase
- Matched against a comprehensive alias dictionary (150+ skill mappings)
- Deduplicated

### 3. Vectorization
- **Vocabulary**: Built from all unique normalized skills
- **Document Frequency (DF)**: Count of resumes containing each skill
- **Inverse Document Frequency (IDF)**: `log(N / DF)` where N = total resumes
- **TF-IDF**: `(skill_count / total_skills) × IDF[skill]`

### 4. Scoring
- **Resume Vectors**: TF-IDF weighted vectors
- **JD Vectors**: Binary vectors (1 if skill required, 0 otherwise)
- **Similarity**: Cosine similarity between vectors (0-1 scale)

## Output Format

```
JD-1: Candidate1(score), Candidate2(score), Candidate3(score)
JD-2: Candidate1(score), Candidate2(score), Candidate3(score)
JD-3: Candidate1(score), Candidate2(score), Candidate3(score)
```

### Example Output

```
JD-1: Arjun Sharma(0.82), Priya Nair(0.00), Rahul Gupta(0.00)
JD-2: Priya Nair(0.83), Rahul Gupta(0.17), Arjun Sharma(0.00)
JD-3: Rahul Gupta(0.91), Arjun Sharma(0.00), Priya Nair(0.00)
```

## Supported Skills

The system recognizes 150+ skill aliases across categories:
- **Languages**: Python, Java, JavaScript, TypeScript, C++, Kotlin, R
- **ML/Data**: Machine Learning, Deep Learning, TensorFlow, PyTorch, NLP, Sklearn, Pandas, NumPy
- **Frontend**: React, Vue, Redux, Tailwind, Jest, GraphQL
- **Backend**: Node.js, Flask, Spring Boot, REST API, Microservices
- **Databases**: SQL, MySQL, PostgreSQL, MongoDB, Redis
- **DevOps**: Docker, Kubernetes, CI/CD, AWS
- **Mobile**: Android, Firebase
- **And more...**

## Usage

```bash
node main.js
```

## File Structure

- `main.js` - Main application with all logic
- `normalise.js` - Companion file for skill aliases reference

## Requirements

- Node.js v20.0+ (or any recent version)
- No external dependencies

## Author

Korean Hackathon Project - Resume Matcher
