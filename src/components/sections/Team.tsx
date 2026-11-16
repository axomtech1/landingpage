// ============================================================
// AXOM TECH — TEAM & LEADERSHIP SECTION
// ============================================================

import React from 'react';
import { TEAM_MEMBERS } from '@/data/team';
import { SectionHeading } from '../ui/SectionHeading';
import { Users } from 'lucide-react';

export const Team: React.FC = () => {
  return (
    <section className="py-6 md:py-8 bg-surface relative" id="team">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        <SectionHeading
          badgeText="Engineering & Leadership"
          badgeVariant="tertiary"
          title="The Minds Behind The Code"
          subtitle="An emerging technology team driven by software craftsmanship, systems reliability, and genuine customer partnership."
          centered={true}
        />

        {/* Team Grid or Placeholder */}
        {TEAM_MEMBERS.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="glass-card rounded-2xl p-3 sm:p-4 glow-border text-center group flex flex-col justify-between"
              >
                <div>
                  <div className="rounded-xl overflow-hidden mb-2.5 border border-outline-variant/30 aspect-square relative bg-surface-container shadow-inner flex items-center justify-center">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={member.name ? `${member.name} - ${member.role}` : 'Team member'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <Users className="w-12 h-12 text-on-surface-variant/40" />
                    )}
                    <div className="absolute top-3 right-3">
                      <span className="w-2 h-2 rounded-full bg-tertiary pulse-green inline-block" />
                    </div>
                  </div>

                  {member.name && (
                    <h3 className="font-headline text-lg font-bold text-white mb-1">
                      {member.name}
                    </h3>
                  )}
                  
                  {member.role && (
                    <p className="font-body text-xs text-tertiary font-semibold mb-1.5">
                      {member.role}
                    </p>
                  )}

                  {member.specialization && (
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                      {member.specialization}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-8 text-center max-w-md mx-auto border border-outline-variant/30">
            <Users className="w-10 h-10 text-tertiary mx-auto mb-3 opacity-80" />
            <h3 className="text-white font-headline text-base font-semibold mb-1">
              Team Profiles Coming Soon
            </h3>
            <p className="text-on-surface-variant text-xs">
              Our engineering and leadership profiles will be updated shortly.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
