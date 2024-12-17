import { PersonalDetails, Experience, Education, Language, Skill, Hobby, TemplateType } from "@/type";
import ModernTemplate from "./ModernTemplate";
import MinimalTemplate from "./MinimalTemplate";
import CreativeTemplate from "./CreativeTemplate";
import SimpleTemplate from "./SimpleTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import ColorfulTemplate from "./ColorfulTemplate";
import { ForwardRefExoticComponent, RefAttributes } from "react";

interface CVTemplateProps {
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

export const CVTemplates: Record<TemplateType, ForwardRefExoticComponent<CVTemplateProps & RefAttributes<unknown>>> = {
    "modern": ModernTemplate,
    "minimal": MinimalTemplate,
    "creative": CreativeTemplate,
    "simple": SimpleTemplate,
    "professional": ProfessionalTemplate,
    "colorful": ColorfulTemplate,
};

export const templateOptions: { id: TemplateType; name: string }[] = [
    { id: "modern", name: "CV Moderne" },
    { id: "minimal", name: "CV Minimaliste" },
    { id: "creative", name: "CV Créatif" },
    { id: "simple", name: "CV Simple" },
    { id: "professional", name: "CV Professionnel" },
    { id: "colorful", name: "CV Coloré" },
];
