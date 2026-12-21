export type ExperienceEntry = {
    id: string;
    post: string;
    company: string;
    place?: string;
    duration: string;
    previousDuration?: string;
    description: string;
    technologies: string[];
    points: string[];
};

// Add verified roles newest first. Use a stable, unique id per role.
export const experience: ExperienceEntry[] = [
    {
        id: "drdo-npol-research-intern",
        post: "Research Intern",
        company: "DRDO Naval Physical and Oceanographic Laboratory",
        place: "Kochi",
        duration: "June 2026 - Present",
        previousDuration: "September 2025 - December 2025",
        description:
            "I built a deep learning model that identifies vessel types from passive sonar recordings.",
        technologies: [
            "Python",
            "TensorFlow",
            "NumPy",
            "Matplotlib",
            "Pandas",
            "scikit-learn",
        ],
        points: [
            "Converted over 100,000 sonar samples into Mel spectrograms and reduced preprocessing time by 35%.",
            "Combined a depthwise separable CNN with a Transformer. The model reached 97.17% accuracy across 12 vessel categories after I adjusted class weights to account for uneven sample counts.",
            "Extended the pipeline to DeepShip, a dataset of recordings from 265 vessels across four commercial categories.",
            "Split high-resolution audio into smaller chunks and stored them as compressed .npz files to reduce memory use during processing.",
        ],
    },
];
