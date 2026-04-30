import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";

export default function ProfileDetail() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get(`/api/profiles/${id}`)
      .then((res) => setProfile(res.data.data))
      .catch(() => setProfile(null));
  }, [id]);

  if (!profile) return <p>Profile not found or not loaded.</p>;

  return (
    <div>
      <h1>{profile.name}</h1>
      <p>Gender: {profile.gender}</p>
      <p>Gender Probability: {profile.gender_probability}</p>
      <p>Age: {profile.age}</p>
      <p>Age Group: {profile.age_group}</p>
      <p>Country: {profile.country_name} ({profile.country_id})</p>
      <p>Country Probability: {profile.country_probability}</p>
      <p>Created At: {profile.created_at}</p>
    </div>
  );
}