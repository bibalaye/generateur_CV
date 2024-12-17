import { PersonalDetails, Experience, Education, Language, Skill, Hobby } from "@/type";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { forwardRef } from "react";

interface SimpleTemplateProps {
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

const SimpleTemplate = forwardRef<HTMLDivElement, SimpleTemplateProps>(({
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
            <div className="bg-base-200 p-8">
                <div className="flex items-center gap-8">
                    {file && (
                        <div className="w-32 h-32 rounded-lg overflow-hidden border-4 border-base-content/10">
                            <Image
                                src={URL.createObjectURL(file)}
                                alt="Profile"
                                width={128}
                                height={128}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                    <div>
                        <h1 className="text-4xl font-bold text-base-content">{personalDetails.firstName} {personalDetails.lastName}</h1>
                        <p className="text-xl mt-2 text-base-content/70">{personalDetails.title}</p>
                        <div className="flex gap-6 mt-4 text-base-content/70">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>{personalDetails.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span>{personalDetails.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{personalDetails.address}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
                {/* Profile */}
                <div>
                    <h2 className="text-2xl font-semibold text-base-content mb-4">Profil</h2>
                    <p className="text-base-content/80 leading-relaxed">{personalDetails.profile}</p>
                </div>

                {/* Experience */}
                <div>
                    <h2 className="text-2xl font-semibold text-base-content mb-4">Expérience Professionnelle</h2>
                    <div className="space-y-6">
                        {experiences.map((experience, index) => (
                            <div key={index} className="border-l-4 border-base-300 pl-4">
                                <h3 className="font-medium text-base-content">{experience.title}</h3>
                                <p className="text-base-content/70">{experience.company}</p>
                                <p className="text-sm text-base-content/50">{experience.startDate} - {experience.endDate}</p>
                                <p className="mt-2 text-base-content/80">{experience.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div>
                    <h2 className="text-2xl font-semibold text-base-content mb-4">Formation</h2>
                    <div className="space-y-6">
                        {educations.map((education, index) => (
                            <div key={index} className="border-l-4 border-base-300 pl-4">
                                <h3 className="font-medium text-base-content">{education.degree}</h3>
                                <p className="text-base-content/70">{education.school}</p>
                                <p className="text-sm text-base-content/50">{education.startDate} - {education.endDate}</p>
                                <p className="mt-2 text-base-content/80">{education.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Skills, Languages, and Hobbies Grid */}
                <div className="grid grid-cols-3 gap-8">
                    {/* Skills */}
                    <div>
                        <h2 className="text-2xl font-semibold text-base-content mb-4">Compétences</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-base-200 text-base-content rounded"
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div>
                        <h2 className="text-2xl font-semibold text-base-content mb-4">Langues</h2>
                        <div className="space-y-3">
                            {languages.map((language, index) => (
                                <div key={index}>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-base-content">{language.name}</span>
                                    </div>
                                    <div className="w-full h-2 bg-base-200 rounded-full">
                                        <div
                                            className="h-full bg-base-content/30 rounded-full"
                                            style={{ width: `${language.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hobbies */}
                    <div>
                        <h2 className="text-2xl font-semibold text-base-content mb-4">Centres d'intérêt</h2>
                        <div className="flex flex-wrap gap-2">
                            {hobbies.map((hobby, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-base-200 text-base-content rounded"
                                >
                                    {hobby.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

SimpleTemplate.displayName = 'SimpleTemplate';

export default SimpleTemplate;
