type ProfileCardProps = {
  name: string;
  handle: string;
  city: string;
  memberSince: number;
  bio: string;
  initials: string;
};

const ProfileCard = ({
  name,
  handle,
  city,
  memberSince,
  bio,
  initials,
}: ProfileCardProps) => (
  <section
    aria-labelledby="profile-heading"
    className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
  >
    <div
      aria-hidden="true"
      className="flex size-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-2xl font-bold text-white"
    >
      {initials}
    </div>
    <div>
      <h1 id="profile-heading" className="text-2xl font-bold text-slate-900">
        {name}
      </h1>
      <p className="text-sm text-slate-500">
        {handle} · {city} · Member since {memberSince}
      </p>
      <p className="mt-3 max-w-prose text-slate-700">{bio}</p>
    </div>
  </section>
);

export default ProfileCard;
