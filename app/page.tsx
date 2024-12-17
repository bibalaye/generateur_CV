"use client"
import { Eye, RotateCw, Save } from "lucide-react";
import Image from "next/image";
import PersonalDetailsForm from "./components/PersonalDetailsForm";
import { useEffect, useRef, useState } from "react";
import { Education, Experience, Hobby, Language, PersonalDetails, Skill } from "@/type";
import { educationsPreset, experiencesPreset, hobbiesPreset, languagesPreset, personalDetailsPreset, skillsPreset } from "@/presets";
import CVPreview from "./components/CVPreview";
import ExperienceForm from "./components/ExperienceForm";
import EducationForm from "./components/EducationForm";
import LanguageForm from "./components/LanguageForm";
import SkillForm from "./components/SkillForm";
import HobbyForm from "./components/HobbyForm";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import confetti from "canvas-confetti"
import { CVTemplates, TemplateType, templateOptions } from './templates/CVTemplates';
import React from "react";

export default function Home() {
  const [personalDetails, setPersonalDetails] = useState<PersonalDetails>(personalDetailsPreset)
  const [file, setFile] = useState<File | null>(null)
  const [theme, setTheme] = useState<string>('light')
  const [zoom, setZoom] = useState<number>(100)
  const [experiences, setExperience] = useState<Experience[]>(experiencesPreset)
  const [educations, setEducations] = useState<Education[]>(educationsPreset)
  const [languages, setLanguages] = useState<Language[]>(languagesPreset)
  const [skills, setSkills] = useState<Skill[]>(skillsPreset)
  const [hobbies, setHobbies] = useState<Hobby[]>(hobbiesPreset);
  const [templateType, setTemplateType] = useState<TemplateType>("modern")

  useEffect(() => {
    const defaultImageUrl = '/profile.jpg'
    fetch(defaultImageUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const defaultFile = new File([blob], "profile.jpg", { type: blob.type })

        setFile(defaultFile)

      })
  }, [])

  const themes = [
    "light",
    "dark",
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
    "dim",
    "nord",
    "sunset",
  ]

  const handleResetPersonalDetails = () => setPersonalDetails(
    {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      photoUrl: '',
      postSeeking: '',
      description: ''
    }
  )

  const handleResetExperiences = () => setExperience([])
  const handleResetEducations = () => setEducations([])
  const handleResetLanguages = () => setLanguages([])
  const handleResetSkills = () => setSkills([])
  const handleResetHobbies = () => setHobbies([]);

  const cvPreviewRef = useRef(null)

  const handleDownloadPdf = async () => {
    const element = cvPreviewRef.current
    if(element){
      try {

        const canvas = await html2canvas(element , {
          scale : 3,
          useCORS: true,
        })
        const imgData = canvas.toDataURL('image/png')

        const pdf = new jsPDF({
          orientation:"portrait",
          unit:'mm',
          format:"A4"
        })
        
        const pdfWidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width 

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`cv.pdf`)

        const modal = document.getElementById('my_modal_3') as HTMLDialogElement
        if(modal){
          modal.close()
        }

        confetti({
             particleCount: 100,
             spread: 70 ,
             origin: {y:0.6},
             zIndex:9999
        })

      } catch (error) {
         console.error('Erreur lors de la génération du PDF :', error);
      }
    }
  }


  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar avec les formulaires */}
      <div className="w-1/2 h-full overflow-y-auto p-6 bg-app-background">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-app-primary mb-2">CV Builder</h1>
            <p className="text-lg text-app-text">Créez votre CV professionnel en quelques clics</p>
          </header>

          {/* Selectors */}
          <div className="flex gap-4 mb-8">
            <div className="flex-1">
              <label className="block text-app-text mb-2 font-medium">Thème</label>
              <select 
                className="select select-bordered w-full"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                {themes.map((themeName) => (
                  <option key={themeName} value={themeName}>
                    {themeName}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-app-text mb-2 font-medium">Template</label>
              <select 
                className="select select-bordered w-full"
                value={templateType}
                onChange={(e) => setTemplateType(e.target.value as TemplateType)}
              >
                {templateOptions.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Form Sections */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-app-primary mb-4">Informations Personnelles</h2>
              <PersonalDetailsForm
                personalDetails={personalDetails}
                setPersonalDetails={setPersonalDetails}
                setFile={setFile}
              />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-app-primary mb-4">Expérience Professionnelle</h2>
              <ExperienceForm
                experience={experiences}
                setExperiences={setExperience}
              />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-app-primary mb-4">Formation</h2>
              <EducationForm
                educations={educations}
                setEducations={setEducations}
              />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-app-primary mb-4">Compétences</h2>
              <SkillForm skills={skills} setSkills={setSkills} />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-app-primary mb-4">Langues</h2>
              <LanguageForm
                languages={languages}
                setLanguages={setLanguages}
              />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-app-primary mb-4">Centres d'intérêt</h2>
              <HobbyForm hobbies={hobbies} setHobbies={setHobbies} />
            </div>
          </div>

          {/* Actions */}
          <div className="sticky bottom-0 bg-app-background pt-4 pb-6 mt-6">
            <div className="flex justify-end gap-4">
              <button 
                onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}
                className="btn bg-app-primary text-white hover:bg-app-primary/90"
              >
                Prévisualiser
              </button>
              <button 
                onClick={handleDownloadPdf}
                className="btn bg-app-accent text-white hover:bg-app-accent/90"
              >
                Télécharger PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="w-1/2 h-full bg-gray-100 p-6 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Preview Controls */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-app-primary">Prévisualisation</h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-app-text">Zoom:</span>
                  <input
                    type="range"
                    min={50}
                    max={200}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="range range-xs range-primary w-32"
                  />
                  <span className="text-sm text-app-text">{zoom}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div className="flex-1 overflow-auto bg-white rounded-lg shadow-md">
            <div className="flex justify-center items-start min-h-full p-6">
              <div
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'top center',
                  transition: 'transform 0.2s ease-in-out'
                }}
              >
                {React.createElement(CVTemplates[templateType], {
                  personalDetails,
                  file,
                  theme,
                  experiences,
                  educations,
                  languages,
                  hobbies,
                  skills,
                  ref: cvPreviewRef
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>

          <div className="mt-5">
            <div className="flex justify-end mb-5">
              <button onClick={handleDownloadPdf} className="btn bg-app-accent text-white hover:bg-app-accent/90">
                Télécharger
                <Save className='w-4' />
              </button>
            </div>

            <div className="w-full max-x-full overflow-auto">
              <div className="w-full max-w-full flex justify-center items-center">
                {React.createElement(CVTemplates[templateType], {
                  personalDetails,
                  file,
                  theme,
                  experiences,
                  educations,
                  languages,
                  hobbies,
                  skills,
                  download: true,
                  ref: cvPreviewRef
                })}
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
