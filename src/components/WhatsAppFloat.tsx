import React from 'react';

export const WhatsAppFloat: React.FC = () => {
  const message = encodeURIComponent(
    'Hello Sony Engineers, I would like to enquire about industrial conveyor rollers and components.'
  );
  const whatsappUrl = `https://wa.me/919426406311?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sony Engineers on WhatsApp"
      title="Chat with Sony Engineers on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-[60px] h-[60px] bg-[#25D366] hover:bg-[#1EBE57] text-white rounded-full shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_10px_30px_rgba(37,211,102,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <span
        aria-hidden="true"
        className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#00995C] border-[3px] border-white shadow-sm"
      />
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.675L2.667 29.333l6.827-1.789a13.27 13.27 0 0 0 6.51 1.727h.005c7.363 0 13.324-5.973 13.324-13.337 0-3.562-1.387-6.911-3.904-9.429a13.246 13.246 0 0 0-9.425-3.838zm0 24.351h-.004a11.06 11.06 0 0 1-5.637-1.544l-.404-.24-4.051 1.062 1.081-3.949-.263-.419a11.028 11.028 0 0 1-1.693-5.887c0-6.103 4.967-11.069 11.075-11.069 2.957 0 5.737 1.153 7.827 3.246a10.999 10.999 0 0 1 3.241 7.827c0 6.108-4.967 11.073-11.171 10.973zm6.071-8.294c-.333-.167-1.969-.972-2.275-1.083-.305-.111-.528-.167-.75.167-.222.333-.861 1.083-1.055 1.305-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.681-1.654-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.805-1.028-2.472-.271-.649-.546-.561-.75-.572-.194-.009-.417-.011-.639-.011s-.583.083-.889.417c-.305.333-1.167 1.139-1.167 2.778s1.195 3.222 1.361 3.444c.167.222 2.35 3.589 5.694 5.033.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.969-.805 2.247-1.583.278-.778.278-1.444.194-1.583-.083-.139-.305-.222-.639-.389z" />
      </svg>
    </a>
  );
};
