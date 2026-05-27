import React from 'react'

export const Post = () => {
  return (
    <>
      <section className="flex gap-8 flex-col max-w-[75ch] mb-6">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold">Why dogs paws smells so good?</h1>
          <h2 className="text-2xl">Have you ever sniff it?</h2>
          <h3>
            by:{' '}
            <a href="#" className="text-[#8bc34a]">
              Lucas Rocha
            </a>{' '}
            - 09/04/2026
          </h3>
        </div>
        <p className="text-xl">
          Have you ever{' '}
          <a href="#" className="text-[#8bc34a]">
            sniff it?
          </a>{' '}
          Have you ever sniff it? Have you ever sniff it? Have you ever sniff
          it? Have you{' '}
          <a href="#" className="text-[#8bc34a]">
            sniff it?
          </a>{' '}
          Have you ever sniff it? Have you ever sniff it? Have you ever sniff
          it? Have you ever sniff it? Have you ever{' '}
          <a href="#" className="text-[#8bc34a]">
            sniff it?
          </a>{' '}
          Have you ever sniff it?Have you ever sniff it? Have you ever sniff
          it?{' '}
        </p>
      </section>
    </>
  )
}
