import { StyleFinderSection } from './StyleFinderSection.jsx';

export function StyleFinderPage({
  existingProfile,
  savedIds,
  savingId,
  onSubmitQuiz,
  onToggleSave,
  onInspectLook,
}) {
  return (
    <div className="py-4 sm:py-6">
      <StyleFinderSection
        existingProfile={existingProfile}
        savedIds={savedIds}
        savingId={savingId}
        onSubmitQuiz={onSubmitQuiz}
        onToggleSave={onToggleSave}
        onInspectLook={onInspectLook}
      />
    </div>
  );
}
