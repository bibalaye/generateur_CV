import { PersonalDetails, Experience, Education, Language, Skill, Hobby } from "@/type";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { forwardRef } from "react";

interface MinimalTemplateProps {
    personalDetails: PersonalDetails;
    file: File | null;
    theme: string;
    experiences: Experience[];
    educations: Education[];
    languages: Language[];
    hobbies: Hobby[];
    skills: Skill[];
    download?: boolean;
}

const MinimalTemplate = forwardRef<HTMLDivElement, MinimalTemplateProps>(({
    personalDetails,
    file,
    theme,
    experiences,
    educations,
    languages,
    hobbies,
    skills
}, ref) => {
    return (
        <div ref={ref} className="w-[210mm] h-[297mm] bg-base-100" data-theme={theme}>
            {/* Header */}
            <div className="p-12 text-center space-y-6">
                {file && (
                    <div className="flex justify-center">
                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-base-content/10">
                            <Image
                                src={URL.createObjectURL(file)}
                                alt="Profile"
                                width={160}
                                height={160}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                )}
                <div>
                    <h1 className="text-4xl font-bold text-base-content">{personalDetails.firstName} {personalDetails.lastName}</h1>
                    <p className="text-xl mt-2 text-base-content/70">{personalDetails.title}</p>
                </div>
                <div className="flex justify-center gap-8 text-base-content/70">
                    <div className="flex items-center gap-2">
                        <Mail className="w-5 h-5" />
                        <span>{personalDetails.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Phone className="w-5 h-5" />
                        <span>{personalDetails.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5" />
                        <span>{personalDetails.address}</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="px-12 space-y-8">
                {/* Profile */}
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-base-content/80 leading-relaxed">{personalDetails.profile}</p>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-2 gap-12">
                    {/* Left Column */}
                    <div className="space-y-8">
                        {/* Experience */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-light text-base-content border-b border-base-content/20 pb-2">
                                Expérience Professionnelle
                            </h2>
                            <div className="space-y-6">
                                {experiences.map((experience, index) => (
                                    <div key={index} className="space-y-2">
                                        <h3 className="font-medium text-base-content">{experience.title}</h3>
                                        <p className="text-base-content/70">{experience.company}</p>
                                        <p className="text-sm text-base-content/50">{experience.startDate} - {experience.endDate}</p>
                                        <p className="text-base-content/80 leading-relaxed">{experience.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-light text-base-content border-b border-base-content/20 pb-2">
                                Compétences
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-base-200 text-base-content rounded-full text-sm"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Education */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-light text-base-content border-b border-base-content/20 pb-2">
                                Formation
                            </h2>
                            <div className="space-y-6">
                                {educations.map((education, index) => (
                                    <div key={index} className="space-y-2">
                                        <h3 className="font-medium text-base-content">{education.degree}</h3>
                                        <p className="text-base-content/70">{education.school}</p>
                                        <p className="text-sm text-base-content/50">{education.startDate} - {education.endDate}</p>
                                        <p className="text-base-content/80 leading-relaxed">{education.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Languages & Hobbies */}
                        <div className="space-y-8">
                            {/* Languages */}
                            <div className="space-y-6">
                                <h2 className="text-2xl font-light text-base-content border-b border-base-content/20 pb-2">
                                    Langues
                                </h2>
                                <div className="space-y-3">
                                    {languages.map((language, index) => (
                                        <div key={index} className="flex justify-between items-center">
                                            <span className="text-base-content">{language.name}</span>
                                            <div className="w-24 h-2 bg-base-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-base-content/30"
                                                    style={{ width: `${language.level}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hobbies */}
                            <div className="space-y-6">
                                <h2 className="text-2xl font-light text-base-content border-b border-base-content/20 pb-2">
                                    Centres d'intérêt
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {hobbies.map((hobby, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-base-200 text-base-content rounded-full text-sm"
                                        >
                                            {hobby.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

MinimalTemplate.displayName = 'MinimalTemplate';

export default MinimalTemplate;
