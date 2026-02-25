import DashboardLayout from "../../layout/DashboardLayout";
import { useState } from "react";
import { User } from "lucide-react";
import { API_BASE } from "../../config/api";

const API = `${API_BASE}/api/admin/create-profile/add`;

export default function AddProfile() {
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [galleryPreview, setGalleryPreview] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    dob: "",
    age: "",
    phone: "",
    email: "",
    district: "",
    state: "",
    religion: "",
    caste: "",
    subCastes: [""],
    education: "",
    occupation: "",
    salary: "",
    heightCm: "",
    heightFt: "",
    heightIn: "",
    weight: "",
    zodiac: "",
    star: "",
    horoscope: "",
    maritalStatus: "unmarried",
    marriages: "",
    children: "",
    avatar: null,
    gallery: [],
    idProofType: "",
    idProofFile: null,
  });

  // AGE
  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const diff = Date.now() - birthDate.getTime();
    return new Date(diff).getUTCFullYear() - 1970;
  };

  const handleChange = (e) => {
    if (e.target.name === "dob") {
      const age = calculateAge(e.target.value);
      age < 18 ? setError("Age must be 18+") : setError("");
      setForm({ ...form, dob: e.target.value, age });
    } else if (e.target.name === "phone") {
      const value = e.target.value.replace(/\D/g, "").slice(0, 10);
      setForm({ ...form, phone: value });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  // SUBCASTE
  const handleSubCasteChange = (i, val) => {
    const updated = [...form.subCastes];
    updated[i] = val;
    setForm({ ...form, subCastes: updated });
  };

  const addSubCaste = () =>
    setForm({ ...form, subCastes: [...form.subCastes, ""] });

  const removeSubCaste = (i) =>
    setForm({
      ...form,
      subCastes: form.subCastes.filter((_, index) => index !== i),
    });

  // AVATAR
  const handleAvatar = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, avatar: file });
    setAvatarPreview(URL.createObjectURL(file));
  };

  // GALLERY
  const handleGallery = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, gallery: files });
    setGalleryPreview(files.map((f) => URL.createObjectURL(f)));
  };

  // SUBMIT
  const handleSubmit = async () => {
    if (form.age < 18) return alert("Age must be 18+");
    if (!form.heightCm && !form.heightFt)
      return alert("Enter height in cm OR feet/inches");
    if (!form.idProofType || !form.idProofFile)
      return alert("ID Proof is mandatory!");

    try {
      setLoading(true);

      const data = new FormData();

      Object.keys(form).forEach((key) => {
        if (key === "gallery") {
          form.gallery.forEach((file) => data.append("gallery", file));
        } else if (key === "avatar") {
          if (form.avatar) data.append("avatar", form.avatar);
        } else if (key === "idProofFile") {
          data.append("idProof", form.idProofFile);
        } else if (key === "subCastes") {
          data.append("subCastes", JSON.stringify(form.subCastes));
        } else {
          data.append(key, form[key]);
        }
      });

      const res = await fetch(API, { method: "POST", body: data });
      const result = await res.json();

      if (res.ok) {
        alert("✅ Profile created");
        window.location.reload();
      } else alert(result.message);
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow space-y-10">
        <h2 className="text-3xl font-bold">Add Matrimony Profile</h2>

        {/* AVATAR */}
        <div className="flex flex-col items-center space-y-3">
          <div className="w-32 h-32 rounded-full bg-gray-100 overflow-hidden border flex items-center justify-center">
            {avatarPreview ? (
              <img src={avatarPreview} className="w-full h-full object-cover" />
            ) : (
              <User size={50} className="text-gray-400" />
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleAvatar} />
        </div>

        {/* BASIC */}
        <Section title="Basic Details">
          <Input name="name" placeholder="Full Name" onChange={handleChange} />
          <Input type="date" name="dob" onChange={handleChange} />
          <Input name="age" value={form.age} disabled />
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex">
            <span className="px-3 bg-gray-100 border border-r-0 rounded-l-xl flex items-center">
              +91
            </span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="input rounded-l-none"
              placeholder="Phone Number"
            />
          </div>

          <Input name="email" placeholder="Email" onChange={handleChange} />
          <Input
            name="district"
            placeholder="District"
            onChange={handleChange}
          />
          <Input name="state" placeholder="State" onChange={handleChange} />
        </Section>

        {/* COMMUNITY */}
        <Section title="Community">
          <Input
            name="religion"
            placeholder="Religion"
            onChange={handleChange}
          />
          <Input name="caste" placeholder="Caste" onChange={handleChange} />
        </Section>

        {/* SUBCASTE */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Sub Castes</h3>
          {form.subCastes.map((sub, i) => (
            <div key={i} className="flex gap-3 mb-2">
              <input
                value={sub}
                onChange={(e) => handleSubCasteChange(i, e.target.value)}
                className="input flex-1"
              />
              {i !== 0 && (
                <button onClick={() => removeSubCaste(i)} className="btn-red">
                  ✕
                </button>
              )}
            </div>
          ))}
          <button onClick={addSubCaste} className="btn-green mt-2">
            + Add Sub Caste
          </button>
        </div>

        {/* PROFESSIONAL */}
        <Section title="Professional">
          <Input
            name="education"
            placeholder="Education"
            onChange={handleChange}
          />
          <Input
            name="occupation"
            placeholder="Occupation"
            onChange={handleChange}
          />
          <Input
            name="salary"
            placeholder="Salary per month"
            onChange={handleChange}
          />
        </Section>

        {/* PERSONAL */}
        <Section title="Personal">
          <Input name="zodiac" placeholder="Zodiac" onChange={handleChange} />
          <Input name="star" placeholder="Star" onChange={handleChange} />
          <Input
            name="horoscope"
            placeholder="Horoscope"
            onChange={handleChange}
          />
        </Section>

        {/* HEIGHT */}
        <Section title="Height">
          <Input
            name="heightCm"
            placeholder="Height (cm)"
            onChange={handleChange}
          />
          <div className="flex gap-3">
            <Input name="heightFt" placeholder="Feet" onChange={handleChange} />
            <Input
              name="heightIn"
              placeholder="Inches"
              onChange={handleChange}
            />
          </div>
        </Section>

        {/* WEIGHT */}
        <Section title="Weight">
          <Input
            name="weight"
            placeholder="Weight (kg)"
            onChange={handleChange}
          />
        </Section>

        {/* GALLERY */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Gallery</h3>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleGallery}
          />
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-4">
            {galleryPreview.map((img, i) => (
              <img
                key={i}
                src={img}
                className="h-28 w-full object-cover rounded-xl"
              />
            ))}
          </div>
        </div>

        {/* ID PROOF */}
        <div className="border p-6 rounded-xl bg-gray-50">
          <h3 className="text-xl font-semibold text-red-600 mb-3">ID Proof</h3>

          <select
            name="idProofType"
            onChange={handleChange}
            className="input mb-3"
          >
            <option value="">Select ID Type</option>
            <option value="aadhaar">Aadhaar</option>
            <option value="license">Driving License</option>
            <option value="voter">Voter ID</option>
          </select>

          <input
            type="file"
            onChange={(e) =>
              setForm({ ...form, idProofFile: e.target.files[0] })
            }
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full md:w-auto bg-indigo-600 text-white px-10 py-3 rounded-xl text-lg"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </DashboardLayout>
  );
}

const Section = ({ title, children }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">{title}</h3>
    <div className="grid md:grid-cols-2 gap-6">{children}</div>
  </div>
);

const Input = (props) => <input {...props} className="input" />;
