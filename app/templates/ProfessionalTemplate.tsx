import { PersonalDetails, Experience, Education, Language, Skill, Hobby } from "@/type";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { forwardRef } from "react";

interface ProfessionalTemplateProps {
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

const ProfessionalTemplate = forwardRef<HTMLDivElement, ProfessionalTemplateProps>(({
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
            {/* Left Sidebar */}
            <div className="w-1/3 fixed left-0 h-full bg-base-200 p-8 space-y-8">
                {file && (
                    <div className="flex justify-center">
                        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-base-content/10">
                            <Image
                                src={URL.createObjectURL(file)}
                                alt="Profile"
                                width={192}
                                height={192}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                )}

                {/* Contact Info */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-base-content border-b border-base-content/20 pb-2">Contact</h2>
                    <div className="space-y-3 text-base-content/70">
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5" />
                            <span>{personalDetails.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5" />
                            <span>{personalDetails.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5" />
                            <span>{personalDetails.address}</span>
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-base-content border-b border-base-content/20 pb-2">Compétences</h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 bg-base-300 text-base-content rounded-full text-sm"
                            >
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Languages */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-base-content border-b border-base-content/20 pb-2">Langues</h2>
                    <div className="space-y-3">
                        {languages.map((language, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-base-content">{language.name}</span>
                                </div>
                                <div className="w-full h-2 bg-base-300 rounded-full overflow-hidden">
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
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-base-content border-b border-base-content/20 pb-2">Centres d'intérêt</h2>
                    <div className="flex flex-wrap gap-2">
                        {hobbies.map((hobby, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 bg-base-300 text-base-content rounded-full text-sm"
                            >
                                {hobby.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="ml-1/3 p-8 space-y-8">
                {/* Header */}
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold text-base-content">{personalDetails.firstName} {personalDetails.lastName}</h1>
                    <p className="text-xl text-base-content/70">{personalDetails.title}</p>
                </div>

                {/* Profile */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-base-content border-b border-base-content/20 pb-2">Profil</h2>
                    <p className="text-base-content/80 leading-relaxed">{personalDetails.profile}</p>
                </div>

                {/* Experience */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-semibold text-base-content border-b border-base-content/20 pb-2">
                        Expérience Professionnelle
                    </h2>
                    <div className="space-y-8">
                        {experiences.map((experience, index) => (
                            <div key={index} className="space-y-2">
                                <h3 className="text-lg font-medium text-base-content">{experience.title}</h3>
                                <p className="text-base-content/70">{experience.company}</p>
                                <p className="text-sm text-base-content/50">{experience.startDate} - {experience.endDate}</p>
                                <p className="text-base-content/80 leading-relaxed">{experience.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-semibold text-base-content border-b border-base-content/20 pb-2">
                        Formation
                    </h2>
                    <div className="space-y-8">
                        {educations.map((education, index) => (
                            <div key={index} className="space-y-2">
                                <h3 className="text-lg font-medium text-base-content">{education.degree}</h3>
                                <p className="text-base-content/70">{education.school}</p>
                                <p className="text-sm text-base-content/50">{education.startDate} - {education.endDate}</p>
                                <p className="text-base-content/80 leading-relaxed">{education.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
});

ProfessionalTemplate.displayName = 'ProfessionalTemplate';

export default ProfessionalTemplate;
