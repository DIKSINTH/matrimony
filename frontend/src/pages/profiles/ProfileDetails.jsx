import DashboardLayout from "../../layout/DashboardLayout";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_BASE } from "../../config/api";

export default function ProfileDetails() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await fetch(`${API_BASE}/api/admin/view-profiles/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();
    setProfile(data);
  };

  if (!profile) return <p className="text-center mt-10">Loading...</p>;

  // ✅ gallery parser
  const galleryImages = profile.gallery
    ? profile.gallery.startsWith("[")
      ? JSON.parse(profile.gallery)
      : profile.gallery.split(",")
    : [];

  return (
    <DashboardLayout>
      <div className="bg-white p-8 rounded-2xl shadow max-w-6xl mx-auto">
        {/* AVATAR */}
        <div className="flex justify-center mb-6">
          <img
            src={`${API_BASE}/uploads/avatars/${profile.avatar}`}
            className="w-32 h-32 rounded-full object-cover border"
          />
        </div>

        <h2 className="text-2xl font-bold text-center mb-8">{profile.name}</h2>

        {/* DETAILS */}
        <div className="grid md:grid-cols-3 gap-4">
          <Detail label="DOB" value={profile.dob} />
          <Detail label="Age" value={profile.age} />
          <Detail label="Phone" value={profile.phone} />
          <Detail label="Email" value={profile.email} />
          <Detail label="Religion" value={profile.religion} />
          <Detail label="Caste" value={profile.caste} />
          <Detail label="Sub Caste" value={profile.sub_castes} />
          <Detail label="Education" value={profile.education} />
          <Detail label="Occupation" value={profile.occupation} />
          <Detail label="Salary" value={profile.salary} />
          <Detail label="State" value={profile.state} />
          <Detail label="District" value={profile.district} />
          <Detail label="Zodiac" value={profile.zodiac} />
          <Detail label="Star" value={profile.star} />
          <Detail label="Marital Status" value={profile.marital_status} />
          <Detail label="No. of Marriages" value={profile.marriages} />
          <Detail label="Children" value={profile.children} />
          <Detail label="Height (cm)" value={profile.height_cm} />
          <Detail
            label="Height (ft)"
            value={`${profile.height_ft}.${profile.height_in}`}
          />
          <Detail label="Weight" value={profile.weight} />
        </div>

        {/* HOROSCOPE */}
        <Section title="Horoscope">
          <p>{profile.horoscope || "-"}</p>
        </Section>

        {/* GALLERY */}
        <Section title="Gallery">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.length > 0 ? (
              galleryImages.map((img, i) => (
                <img
                  key={i}
                  src={`${API_BASE}/uploads/gallery/${img}`}
                  className="rounded-lg h-32 w-full object-cover"
                />
              ))
            ) : (
              <p>No images</p>
            )}
          </div>
        </Section>

        {/* ID PROOF */}
        <Section title="ID Proof">
          <Detail label="Proof Type" value={profile.id_proof_type} />

          {profile.id_proof_file && (
            <a
              href={`${API_BASE}/uploads/id_proofs/${profile.id_proof_file}`}
              target="_blank"
              className="text-blue-600 underline"
            >
              View ID Proof
            </a>
          )}
        </Section>
      </div>
    </DashboardLayout>
  );
}

const Detail = ({ label, value }) => (
  <div className="border p-3 rounded-lg">
    <p className="text-gray-500 text-sm">{label}</p>
    <p className="font-semibold">{value || "-"}</p>
  </div>
);

const Section = ({ title, children }) => (
  <div className="mt-10">
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    {children}
  </div>
);
