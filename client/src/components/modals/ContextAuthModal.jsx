import { Dialog } from "@headlessui/react";

const ContextAuthModal = ({
  isModalOpen,
  setIsModalOpen,
  setIsConsentGiven,
  isModerator,
}) => {
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <Dialog
      open={isModalOpen}
      onClose={handleCloseModal}
      className="relative z-50"
    >
      <div className="fixed inset-0 bg-slate-900/60" aria-hidden="true" />
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-lg rounded-xl bg-white p-5 sm:p-8">
            <Dialog.Title className="mb-4 text-xl font-semibold text-slate-900">
              Context-Based Authentication
            </Dialog.Title>
            {isModerator ? (
              <p className="mb-6 text-gray-600">
                This feature is not available for moderators.
              </p>
            ) : (
              <p className="mb-6 text-gray-600">
                To enhance the security of your account, we offer context-based
                authentication. By enabling this feature, we will process
                certain information about your device and location, including
                your current location, device, browser info, and IP address.
                This information will be used to verify your identity when you
                sign in from a new location or device, and will be encrypted and
                kept confidential. Please note that email verification is
                required to enable this feature. Would you like to enable
                context-based authentication and enhance the security of your
                account?
              </p>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsConsentGiven(false);
                  handleCloseModal();
                }}
                className="min-h-[44px] rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {isModerator ? "Close" : "No, thanks"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsConsentGiven(true);
                  handleCloseModal();
                }}
                hidden={isModerator}
                className="min-h-[44px] rounded-lg bg-[#135ca6] px-4 text-sm font-semibold text-white hover:bg-[#104d8b]"
              >
                Yes, enable
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </div>
    </Dialog>
  );
};

export default ContextAuthModal;
