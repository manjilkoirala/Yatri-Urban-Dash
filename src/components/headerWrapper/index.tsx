import Link from "next/link";
import { Button } from "../ui/button";

const HeaderWrapper = ({
  children,
  title,
  buttonTitle,
  subheading,
  link,
}: {
  children?: React.ReactNode;
  title?: string;
  buttonTitle?: string;
  subheading?: string;
  link?: string;
}) => {
  return (
    <div className="md:px-[30px] sm:py-[30px] py-6 px-6 flex flex-col w-full gap-7 md:max-w-2xl lg:max-w-none">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-heading">{title}</h2>
          {subheading && <p className="font-bold text-[16px]">{subheading}</p>}
        </div>
        {buttonTitle && link && (
          <Link href={link}>
            <Button>{buttonTitle}</Button>
          </Link>
        )}
      </div>
      {children}
    </div>
  );
};

export default HeaderWrapper;
