import type { Metadata } from "next";
import FavoritesSummary from "@/components/FavoritesSummary";
import ProfileCard from "@/components/ProfileCard";

export const metadata: Metadata = {
  title: "Profile | Wanderlust Explorer",
};

const ProfilePage = () => (
  <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-10 md:px-6">
    <ProfileCard
      name="Alex Rivera"
      handle="@alexrivera"
      city="Lisbon, Portugal"
      memberSince={2023}
      bio="Weekend wanderer and food-tour fanatic. Always looking for the next sailing route or hidden trail."
      initials="AR"
    />
    <FavoritesSummary />
  </main>
);

export default ProfilePage;
