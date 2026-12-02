import { Link } from "react-router-dom";

const QuickActionCard = ({ label, icon: Icon, to }) => (
  <Link
    to={to}
    className="flex flex-col items-center justify-center gap-4 p-8 xs:p-5 bg-gray-100 rounded-[10px] border border-gray-300 hover:bg-gray-200/70 transition-colors"
  >
    <span className="size-11 rounded-full bg-stone-900 flex items-center justify-center">
      <Icon aria-hidden="true" className="size-6 text-gold-500" strokeWidth={1.75} />
    </span>
    <span className="text-black text-base font-medium font-['Poppins'] text-center xs:text-sm">
      {label}
    </span>
  </Link>
);

export default QuickActionCard;
