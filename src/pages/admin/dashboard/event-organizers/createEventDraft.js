// In-memory draft store for the 2-step Create/Edit Event flow.
// Kept in memory (instead of sessionStorage) so File objects (banner) and
// Date instances (eventDate) survive back/forward navigation intact.

let activeDraft = {
  key: null,
  basics: null,
  details: null,
};

export const getCreateEventDraft = (key) => {
  if (!key || activeDraft.key !== key) return null;
  return activeDraft;
};

export const saveCreateEventBasics = (key, basics) => {
  if (!key) return;
  if (activeDraft.key !== key) {
    activeDraft = { key, basics, details: null };
  } else {
    activeDraft = { ...activeDraft, basics };
  }
};

export const saveCreateEventDetails = (key, details) => {
  if (!key) return;
  if (activeDraft.key !== key) {
    activeDraft = { key, basics: null, details };
  } else {
    activeDraft = { ...activeDraft, details };
  }
};

export const clearCreateEventDraft = () => {
  activeDraft = { key: null, basics: null, details: null };
};
