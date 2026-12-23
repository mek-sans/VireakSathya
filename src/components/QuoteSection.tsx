export function QuoteSection() {
  return (
    <section aria-label="Engineering motto" className="pb-20">
      <div className="mx-auto max-w-[712px]">
        <div className="relative border border-[#ABB2BF] px-6 py-7 sm:px-8 sm:py-8">
          <span
            aria-hidden="true"
            className="absolute -top-4 left-3 bg-[#282C33] px-2 text-3xl font-bold leading-none text-[#ABB2BF]"
          >
            &ldquo;
          </span>
          <p className="text-lg font-medium leading-relaxed text-white sm:text-2xl">
            First, solve the problem. Then, write the code.
          </p>
          <span
            aria-hidden="true"
            className="absolute -bottom-5 right-3 bg-[#282C33] px-2 text-3xl font-bold leading-none text-[#ABB2BF]"
          >
            &rdquo;
          </span>
        </div>

        <div className="flex justify-end">
          <div className="border-x border-b border-[#ABB2BF] px-4 py-3 text-lg font-normal text-white sm:text-2xl">
            - John Johnson
          </div>
        </div>
      </div>
    </section>
  );
}
