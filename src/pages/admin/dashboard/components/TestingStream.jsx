// Before
if (user && user.profile && user.profile.image) {
  const url = user.profile.image.url;
}

// After. Cleaner, safer and more readable
const url = user?.profile?.image?.url;
