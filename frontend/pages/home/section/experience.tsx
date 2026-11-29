import React, {useRef, useState} from 'react';
import Image from 'next/image';
import {experiences, type Experience} from '../../../data/experience';

const recentExperiences = experiences.filter(
  experience => !experience.wasStudent,
);
const studentExperiences = experiences.filter(
  experience => experience.wasStudent,
);
const whiteIconBackgrounds = new Set(['google', 'nor1', 'observable']);

export default function SectionExperience() {
  return (
    <section
      id="experience"
      className="bg-gradient-to-r from-secondary-surfaceStart to-secondary-surfaceEnd overflow-x-hidden text-white [box-shadow:inset_0_-20px_20px_-20px_rgba(0,0,0,0.35)] [&>_.title]:cursor-pointer"
    >
      <h2 className="font-montserrat text-black-light font-bold text-large tracking-[9px] uppercase text-center py-5 px-0 pb-[10px] text-white">
        Experience
      </h2>
      <p className="text-center text-white">
        <em>Where I've worked</em>
      </p>
      <div className="mx-auto py-[10px] px-[10px] max-w-[1000px]">
        {recentExperiences.map(renderExperience)}
        <section
          aria-labelledby="earlier-experience"
          className="mt-3 border-t border-white/20 px-4 py-5"
        >
          <h3
            id="earlier-experience"
            className="mb-3 text-center text-small font-bold uppercase tracking-[2px]"
          >
            Earlier experience
          </h3>
          <ul className="grid grid-cols-3 gap-x-6 gap-y-3 text-small max-[700px]:grid-cols-2 max-[500px]:grid-cols-1">
            {studentExperiences.flatMap(experience =>
              experience.roles.map(role => (
                <li
                  key={experience.id + role.dateRange}
                  className="flex items-start gap-2"
                >
                  <SpinningExperienceLogo
                    company={experience.company}
                    id={experience.id}
                    isWhite={whiteIconBackgrounds.has(experience.id)}
                    size="small"
                  />
                  <span className="min-w-0">
                    <span className="block leading-snug">
                      <strong>{experience.company}</strong> · {role.title}
                    </span>
                    <span className="mt-1 block leading-snug text-white/80">
                      {role.shortSummary} · {role.dateRange}
                    </span>
                  </span>
                </li>
              )),
            )}
          </ul>
        </section>
      </div>
    </section>
  );
}

function SpinningExperienceLogo({
  company,
  id,
  isWhite,
  size,
}: {
  company: string;
  id: string;
  isWhite: boolean;
  size: 'small' | 'large';
}) {
  const [rotation, setRotation] = useState(0);
  const ignoreClickFromHover = useRef(false);
  const isSmall = size === 'small';
  const imageSize = isSmall ? 28 : 64;
  const imageClasses = `absolute inset-0 h-full w-full select-none rounded-full [backface-visibility:hidden] ${
    isWhite ? 'bg-white' : ''
  }`;
  const spinOnce = () => {
    setRotation(degrees => degrees + 180);
  };

  return (
    <button
      type="button"
      aria-label={`Spin ${company} logo`}
      className={`flex shrink-0 appearance-none items-center justify-center border-0 bg-transparent p-0 ${
        isSmall ? 'h-[44px] w-[44px]' : 'mx-auto h-16 w-16'
      }`}
      onPointerEnter={event => {
        if (event.pointerType === 'touch') {
          return;
        }
        ignoreClickFromHover.current = true;
        spinOnce();
      }}
      onClick={() => {
        if (ignoreClickFromHover.current) {
          ignoreClickFromHover.current = false;
          return;
        }
        spinOnce();
      }}
    >
      <span
        className={`block [perspective:300px] ${
          isSmall ? 'h-7 w-7' : 'h-16 w-16'
        }`}
      >
        <span
          data-spin-coin
          className="relative block h-full w-full [transform-style:preserve-3d] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{transform: `rotateY(${rotation}deg)`}}
        >
          <Image
            width={imageSize}
            height={imageSize}
            className={imageClasses}
            src={`/images/icons/${id}.svg`}
            alt=""
            draggable={false}
            sizes={`${imageSize}px`}
          />
          <Image
            width={imageSize}
            height={imageSize}
            className={`${imageClasses} [transform:rotateY(180deg)]`}
            src={`/images/icons/${id}.svg`}
            alt=""
            aria-hidden="true"
            draggable={false}
            sizes={`${imageSize}px`}
          />
        </span>
      </span>
    </button>
  );
}

function isOlderRole(dateRange: string) {
  const startYear = Number.parseInt(dateRange, 10);
  return Number.isFinite(startYear) && startYear < 2022;
}

function renderExperience(experience: Experience) {
  const experienceKey = experience.id + experience.roles[0].dateRange;
  const isWhite = whiteIconBackgrounds.has(experience.id);

  return (
    <article
      key={experienceKey}
      className={`${experience.id} grid grid-cols-[64px_1fr] items-start gap-4 rounded-[5px] p-4 transition-colors duration-normal hover:bg-white/10 max-[600px]:grid-cols-1`}
    >
      <SpinningExperienceLogo
        company={experience.company}
        id={experience.id}
        isWhite={isWhite}
        size="large"
      />
      <div>
        {experience.roles.map(role => {
          const bullets = role.bullets?.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ));

          return (
            <div
              key={experienceKey + role.dateRange}
              className="mb-4 last:mb-0"
            >
              <div>
                <h3 className="float-left">
                  {experience.company} - {role.title}
                </h3>
                <p className="float-right text-[18px]">{role.dateRange}</p>
                <div className="clear-both"></div>
              </div>
              <div className="mx-auto mt-2 text-white">
                {role.summary ? (
                  <div className="experience-summary">{role.summary}</div>
                ) : null}
                {role.bullets ? (
                  isOlderRole(role.dateRange) ? (
                    <details className="mt-2">
                      <summary className="cursor-pointer text-small text-white/80 hover:text-white">
                        Highlights
                      </summary>
                      <ul className="py-2 text-small leading-normal list-disc list-inside">
                        {bullets}
                      </ul>
                    </details>
                  ) : (
                    <ul className="py-2 text-small leading-normal list-disc list-inside">
                      {bullets}
                    </ul>
                  )
                ) : (
                  ''
                )}
                <div className="pt-1 text-small">
                  {role.languages.map(language => (
                    <div
                      key={language}
                      className="mx-1 my-1 inline-block rounded-[3px] bg-white/10 px-1"
                    >
                      {language}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
