import { PersonalDetails, Experience, Education, Language, Skill, Hobby } from "@/type";
import Image from "next/image";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import { forwardRef } from "react";

interface CreativeTemplateProps {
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

const CreativeTemplate = forwardRef<HTMLDivElement, CreativeTemplateProps>(({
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
            {/* Header with diagonal design */}
            <div className="relative h-80 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-secondary transform -skew-y-6 origin-top-left"></div>
                <div className="relative z-10 p-12 flex items-center gap-8">
                    {file && (
                        <div className="w-48 h-48 rounded-2xl overflow-hidden border-8 border-primary-content/10 transform rotate-3 shadow-xl">
                            <Image
                                src={URL.createObjectURL(file)}
                                alt="Profile"
                                width={192}
                                height={192}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                    <div className="text-primary-content">
                        <h1 className="text-5xl font-bold">{personalDetails.firstName} {personalDetails.lastName}</h1>
                        <p className="text-2xl mt-2 opacity-90">{personalDetails.title}</p>
                        <div className="flex gap-6 mt-6 opacity-80">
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
                </div>
            </div>

            {/* Content */}
            <div className="p-12 -mt-12">
                {/* Profile with creative card design */}
                <div className="bg-base-200 p-6 rounded-xl shadow-lg transform -rotate-1 mb-12">
                    <h2 className="text-2xl font-bold text-primary mb-4">Profil</h2>
                    <p className="text-base-content/80 leading-relaxed">{personalDetails.profile}</p>
                </div>

                {/* Three Column Layout */}
                <div className="grid grid-cols-3 gap-8">
                    {/* Experience Column */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-primary mb-6">Expérience Professionnelle</h2>
                        <div className="space-y-6">
                            {experiences.map((experience, index) => (
                                <div 
                                    key={index} 
                                    className="bg-base-200 p-4 rounded-lg shadow-md transform hover:rotate-1 transition-transform duration-200 border-l-4 border-secondary"
                                >
                                    <h3 className="font-semibold text-base-content">{experience.title}</h3>
                                    <p className="text-base-content/70">{experience.company}</p>
                                    <p className="text-sm text-base-content/50">{experience.startDate} - {experience.endDate}</p>
                                    <p className="mt-2 text-base-content/80">{experience.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Middle Column: Education and Skills */}
                    <div className="space-y-8">
                        {/* Education */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Formation</h2>
                            <div className="space-y-6">
                                {educations.map((education, index) => (
                                    <div 
                                        key={index} 
                                        className="bg-base-200 p-4 rounded-lg shadow-md transform hover:-rotate-1 transition-transform duration-200 border-r-4 border-accent"
                                    >
                                        <h3 className="font-semibold text-base-content">{education.degree}</h3>
                                        <p className="text-base-content/70">{education.school}</p>
                                        <p className="text-sm text-base-content/50">{education.startDate} - {education.endDate}</p>
                                        <p className="mt-2 text-base-content/80">{education.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skills with creative display */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Compétences</h2>
                            <div className="flex flex-wrap gap-3">
                                {skills.map((skill, index) => (
                                    <div 
                                        key={index} 
                                        className="group relative"
                                    >
                                        <div className="absolute inset-0 bg-secondary/20 rounded-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-200"></div>
                                        <span className="relative block px-4 py-2 bg-secondary text-secondary-content rounded-lg transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Languages and Hobbies */}
                    <div className="space-y-8">
                        {/* Languages with creative progress bars */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Langues</h2>
                            <div className="space-y-4">
                                {languages.map((language, index) => (
                                    <div key={index} className="bg-base-200 p-4 rounded-lg">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-base-content font-medium">{language.name}</span>
                                            <div className="flex">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        className={`w-4 h-4 ${
                                                            star <= Math.round(language.level / 20)
                                                                ? 'text-primary fill-primary'
                                                                : 'text-base-300'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <div className="w-full h-2 bg-base-300 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary transform skew-x-12"
                                                style={{ width: `${language.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Hobbies with creative design */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Centres d'intérêt</h2>
                            <div className="flex flex-wrap gap-3">
                                {hobbies.map((hobby, index) => (
                                    <div 
                                        key={index} 
                                        className="group relative"
                                    >
                                        <div className="absolute inset-0 bg-accent/20 rounded-full transform -rotate-3 group-hover:rotate-0 transition-transform duration-200"></div>
                                        <span className="relative block px-4 py-2 bg-accent text-accent-content rounded-full transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
                                            {hobby.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

CreativeTemplate.displayName = 'CreativeTemplate';

export default CreativeTemplate;
