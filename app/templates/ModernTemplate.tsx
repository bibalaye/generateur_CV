import { PersonalDetails, Experience, Education, Language, Skill, Hobby } from "@/type";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { forwardRef } from "react";

interface ModernTemplateProps {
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

const ModernTemplate = forwardRef<HTMLDivElement, ModernTemplateProps>(({
    personalDetails,
    file,
    experiences,
    educations,
    languages,
    hobbies,
    skills
}, ref) => {
    return (
        <div ref={ref} className="w-[210mm] h-[297mm] bg-background shadow-lg flex" data-theme="cvbuilder">
            {/* Sidebar */}
            <div className="w-1/3 bg-primary text-white p-8 space-y-8">
                {/* Photo */}
                <div className="flex justify-center">
                    {file && (
                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-accent">
                            <Image
                                src={URL.createObjectURL(file)}
                                alt="Profile"
                                width={160}
                                height={160}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                </div>

                {/* Contact Info */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold border-b-2 border-accent pb-2">Contact</h2>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 flex-shrink-0" />
                            <span className="text-sm break-words">{personalDetails.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 flex-shrink-0" />
                            <span className="text-sm">{personalDetails.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 flex-shrink-0" />
                            <span className="text-sm break-words">{personalDetails.address}</span>
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold border-b-2 border-accent pb-2">Compétences</h2>
                    <div className="space-y-4">
                        {skills.map((skill, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">{skill.name}</span>
                                    <span className="text-sm">{skill.level}%</span>
                                </div>
                                <div className="w-full bg-primary-dark rounded-full h-2">
                                    <div
                                        className="bg-accent h-2 rounded-full"
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Languages */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold border-b-2 border-accent pb-2">Langues</h2>
                    <div className="space-y-4">
                        {languages.map((language, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm">{language.name}</span>
                                    <span className="text-sm">{language.level}%</span>
                                </div>
                                <div className="w-full bg-primary-dark rounded-full h-2">
                                    <div
                                        className="bg-accent h-2 rounded-full"
                                        style={{ width: `${language.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hobbies */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold border-b-2 border-accent pb-2">Centres d'intérêt</h2>
                    <div className="flex flex-wrap gap-2">
                        {hobbies.map((hobby, index) => (
                            <span
                                key={index}
                                className="bg-primary-dark px-3 py-1 rounded-full text-sm"
                            >
                                {hobby.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="w-2/3 p-8 space-y-8">
                {/* Header */}
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold text-primary">{personalDetails.firstName} {personalDetails.lastName}</h1>
                    <p className="text-xl text-accent">{personalDetails.title}</p>
                </div>

                {/* Profile */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-primary border-b-2 border-accent pb-2">Profil</h2>
                    <p className="text-text-light leading-relaxed">{personalDetails.profile}</p>
                </div>

                {/* Experience */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-primary border-b-2 border-accent pb-2">Expérience Professionnelle</h2>
                    <div className="space-y-6">
                        {experiences.map((experience, index) => (
                            <div key={index} className="space-y-2">
                                <h3 className="text-lg font-semibold">{experience.title}</h3>
                                <p className="text-accent">{experience.company}</p>
                                <p className="text-sm text-text-light">{experience.startDate} - {experience.endDate}</p>
                                <p className="text-text-light leading-relaxed">{experience.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-primary border-b-2 border-accent pb-2">Formation</h2>
                    <div className="space-y-6">
                        {educations.map((education, index) => (
                            <div key={index} className="space-y-2">
                                <h3 className="text-lg font-semibold">{education.degree}</h3>
                                <p className="text-accent">{education.school}</p>
                                <p className="text-sm text-text-light">{education.startDate} - {education.endDate}</p>
                                <p className="text-text-light leading-relaxed">{education.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
});

ModernTemplate.displayName = 'ModernTemplate';

export default ModernTemplate;
