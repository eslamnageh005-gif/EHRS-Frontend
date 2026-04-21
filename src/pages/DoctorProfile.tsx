import { useRef, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Edit, Save, Camera } from "lucide-react";
import { useProfile } from "@/contexts/ProfileContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DoctorProfile() {
  const [editing, setEditing] = useState(false);
  const { profileImage, setProfileImage: setGlobalImage } = useProfile();
  const { t } = useLanguage();
  const [draftImage, setDraftImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "Dr. John Doe",
    specialty: "Cardiology",
    license: "123456789",
    contact: "johndoe@example.com",
    hospital: "City General Hospital",
    about: "Dr. John Doe is a board-certified cardiologist with over 12 years of experience.",
  });

  const [draft, setDraft] = useState({ ...formData });

  const infoRows = [
    { label: t.medicalLicense, key: "license" as const },
    { label: t.contact, key: "contact" as const },
    { label: t.affiliatedHospital, key: "hospital" as const },
  ];

  const handleSave = () => {
    setFormData({ ...draft });
    if (draftImage) {
      setGlobalImage(draftImage);
      setDraftImage(null);
    }
    setEditing(false);
  };

  const handleEdit = () => {
    setDraft({ ...formData });
    setDraftImage(null);
    setEditing(true);
  };

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl md:text-2xl font-bold text-foreground">{t.doctorProfile}</h1>
        <button
          onClick={editing ? handleSave : handleEdit}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-foreground text-background hover:opacity-90 transition-opacity"
        >
          {editing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
          {editing ? t.saveProfile : t.editProfile}
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border p-6 md:p-8 max-w-3xl">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <div className="shrink-0 relative group">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden ring-4 ring-primary">
              <img src={draftImage || profileImage} alt={t.drName} className="w-full h-full object-cover" />
            </div>
            {editing && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setDraftImage(URL.createObjectURL(file));
                  }}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Camera className="w-8 h-8 text-white" />
                </button>
              </>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left rtl:sm:text-right">
            {editing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="text-xl md:text-2xl font-bold text-foreground bg-background border border-border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-ring w-full"
                />
                <input
                  type="text"
                  value={draft.specialty}
                  onChange={(e) => setDraft({ ...draft, specialty: e.target.value })}
                  className="text-sm text-muted-foreground font-medium bg-background border border-border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-ring w-full"
                />
              </div>
            ) : (
              <>
                <h2 className="text-xl md:text-2xl font-bold text-foreground">{formData.name}</h2>
                <p className="text-sm text-muted-foreground font-medium mt-1">{formData.specialty}</p>
              </>
            )}

            <div className="mt-6 space-y-4">
              {infoRows.map((row) => (
                <div key={row.key} className="flex flex-col sm:flex-row sm:gap-8">
                  <p className="text-sm font-semibold text-foreground sm:w-44 shrink-0">{row.label}</p>
                  {editing ? (
                    <input
                      type="text"
                      value={draft[row.key]}
                      onChange={(e) => setDraft({ ...draft, [row.key]: e.target.value })}
                      className="text-sm text-foreground bg-background border border-border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{formData[row.key]}</p>
                  )}
                </div>
              ))}

              <div className="flex flex-col sm:flex-row sm:gap-8">
                <p className="text-sm font-semibold text-foreground sm:w-44 shrink-0">{t.about}</p>
                {editing ? (
                  <textarea
                    value={draft.about}
                    onChange={(e) => setDraft({ ...draft, about: e.target.value })}
                    rows={3}
                    className="flex-1 text-sm bg-background border border-border rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground">{formData.about}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
