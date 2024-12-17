import { PersonalDetails, Experience, Education, Language, Skill, Hobby } from "@/type";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { forwardRef } from "react";

interface ColorfulTemplateProps {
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

const ColorfulTemplate = forwardRef<HTMLDivElement, ColorfulTemplateProps>(({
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
            {/* Header with Accent Color */}
            <div className="bg-primary text-primary-content p-12">
                <div className="flex items-center gap-8">
                    {file && (
                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary-content/20">
                            <Image
                                src={URL.createObjectURL(file)}
                                alt="Profile"
                                width={160}
                                height={160}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                    <div>
                        <h1 className="text-4xl font-bold">{personalDetails.firstName} {personalDetails.lastName}</h1>
                        <p className="text-xl mt-2 opacity-90">{personalDetails.title}</p>
                        <div className="flex gap-6 mt-4 opacity-80">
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
            <div className="p-12 space-y-8">
                {/* Profile */}
                <div className="max-w-3xl">
                    <h2 className="text-2xl font-bold text-primary mb-4">Profil</h2>
                    <p className="text-base-content/80 leading-relaxed">{personalDetails.profile}</p>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-2 gap-12">
                    {/* Left Column */}
                    <div className="space-y-8">
                        {/* Experience */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Expérience Professionnelle</h2>
                            <div className="space-y-6">
                                {experiences.map((experience, index) => (
                                    <div key={index} className="p-4 bg-base-200 rounded-lg space-y-2">
                                        <h3 className="font-semibold text-base-content">{experience.title}</h3>
                                        <p className="text-base-content/70">{experience.company}</p>
                                        <p className="text-sm text-base-content/50">{experience.startDate} - {experience.endDate}</p>
                                        <p className="text-base-content/80 leading-relaxed">{experience.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skills */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Compétences</h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-secondary text-secondary-content rounded-full text-sm"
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
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Formation</h2>
                            <div className="space-y-6">
                                {educations.map((education, index) => (
                                    <div key={index} className="p-4 bg-base-200 rounded-lg space-y-2">
                                        <h3 className="font-semibold text-base-content">{education.degree}</h3>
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
                            <div>
                                <h2 className="text-2xl font-bold text-primary mb-6">Langues</h2>
                                <div className="space-y-4">
                                    {languages.map((language, index) => (
                                        <div key={index} className="p-4 bg-base-200 rounded-lg">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-base-content">{language.name}</span>
                                            </div>
                                            <div className="w-full h-2 bg-base-300 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${language.level}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hobbies */}
                            <div>
                                <h2 className="text-2xl font-bold text-primary mb-6">Centres d'intérêt</h2>
                                <div className="flex flex-wrap gap-2">
                                    {hobbies.map((hobby, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-accent text-accent-content rounded-full text-sm"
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

ColorfulTemplate.displayName = 'ColorfulTemplate';

export default ColorfulTemplate;
