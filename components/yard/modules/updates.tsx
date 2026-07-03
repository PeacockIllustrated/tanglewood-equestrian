"use client";

import { useState } from "react";
import {
  SEED_UPDATES,
  horseById,
  relativeDay,
  type Update,
} from "@/lib/yard-demo";

/*
  The owner communication preview. One quiet feed per horse: the yard posts
  what happened, the owner reads it when it suits them, and anything the
  owner asks arrives written down. The toggle shows both sides of the same
  conversation. State lives in memory only.
*/
const ACCOUNTS = [
  { horseId: "alfie", owner: "Sarah Elliott" },
  { horseId: "bella", owner: "Rachel Dodd" },
] as const;

const CATEGORIES = ["Care", "Farrier", "Vet", "Schooling", "Note"] as const;

const tile =
  "border px-[16px] py-[11px] text-left font-display text-[13.5px] font-medium transition-colors duration-200";
const tileOff = "border-hair text-charcoal hover:border-orange hover:text-orange";
const tileOn = "border-charcoal bg-charcoal text-cream";

export function UpdatesModule() {
  const [view, setView] = useState<"owner" | "team">("owner");
  const [account, setAccount] = useState<(typeof ACCOUNTS)[number]>(ACCOUNTS[0]);
  const [updates, setUpdates] = useState<Update[]>(SEED_UPDATES);

  // Owner composer
  const [ownerMessage, setOwnerMessage] = useState("");
  // Team composer
  const [teamCategory, setTeamCategory] = useState<(typeof CATEGORIES)[number]>("Care");
  const [teamBody, setTeamBody] = useState("");

  const feed = updates.filter((u) => u.horseId === account.horseId);
  const horse = horseById(account.horseId);

  const sendOwnerMessage = () => {
    if (!ownerMessage.trim()) return;
    setUpdates([
      {
        id: `u-${Date.now()}`,
        horseId: account.horseId,
        category: "Note",
        body: ownerMessage.trim(),
        daysAgo: 0,
        fromOwner: true,
      },
      ...updates,
    ]);
    setOwnerMessage("");
  };

  const postTeamUpdate = () => {
    if (!teamBody.trim()) return;
    setUpdates([
      {
        id: `u-${Date.now()}`,
        horseId: account.horseId,
        category: teamCategory,
        body: teamBody.trim(),
        daysAgo: 0,
      },
      ...updates,
    ]);
    setTeamBody("");
  };

  return (
    <>
      {/* Whose eyes */}
      <div className="flex flex-wrap items-end justify-between gap-[14px]">
        <div>
          <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
            Seen as
          </p>
          <div className="mt-[8px] flex gap-[8px]">
            <button
              type="button"
              onClick={() => setView("owner")}
              aria-pressed={view === "owner"}
              className={`${tile} ${view === "owner" ? tileOn : tileOff}`}
            >
              The owner
            </button>
            <button
              type="button"
              onClick={() => setView("team")}
              aria-pressed={view === "team"}
              className={`${tile} ${view === "team" ? tileOn : tileOff}`}
            >
              The yard team
            </button>
          </div>
        </div>
        <div>
          <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
            Account
          </p>
          <div className="mt-[8px] flex gap-[8px]">
            {ACCOUNTS.map((a) => (
              <button
                key={a.horseId}
                type="button"
                onClick={() => setAccount(a)}
                aria-pressed={account.horseId === a.horseId}
                className={`${tile} ${account.horseId === a.horseId ? tileOn : tileOff}`}
              >
                {horseById(a.horseId)?.name}
                <span
                  className={`block font-body text-[10.5px] font-normal ${
                    account.horseId === a.horseId ? "text-cream/85" : "text-grey"
                  }`}
                >
                  {a.owner}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-[18px] grid gap-[14px] lg:grid-cols-[0.9fr_1.1fr]">
        {/* Composer */}
        <section
          aria-label={view === "owner" ? "Ask the yard" : "Post an update"}
          className="h-fit border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]"
        >
          {view === "owner" ? (
            <>
              <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
                Ask the yard
              </p>
              <p className="mt-[8px] font-quote text-[13px] italic leading-[1.6] text-grey">
                Requests land in the yard&apos;s day list, written down, instead
                of in a phone call at feed time.
              </p>
              <label htmlFor="owner-msg" className="sr-only">
                Your message to the yard
              </label>
              <textarea
                id="owner-msg"
                rows={3}
                value={ownerMessage}
                onChange={(e) => setOwnerMessage(e.target.value)}
                placeholder={`About ${horse?.name}`}
                className="mt-[12px] w-full resize-y border border-hair bg-transparent px-[12px] py-[10px] font-body text-[14px] text-ink caret-orange transition-colors duration-300 placeholder:text-grey/60 focus:border-orange"
              />
              <button
                type="button"
                onClick={sendOwnerMessage}
                disabled={!ownerMessage.trim()}
                className="mt-[12px] bg-charcoal px-[22px] py-[12px] font-display text-[13.5px] font-medium tracking-[0.02em] text-cream transition-opacity duration-300 disabled:opacity-40"
              >
                Send to the yard
              </button>
            </>
          ) : (
            <>
              <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-grey">
                Post an update on {horse?.name}
              </p>
              <p className="mt-[8px] font-quote text-[13px] italic leading-[1.6] text-grey">
                Thirty seconds after the farrier leaves, before the same
                question arrives three times.
              </p>
              <div className="mt-[12px] flex flex-wrap gap-[6px]">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setTeamCategory(c)}
                    aria-pressed={teamCategory === c}
                    className={[
                      "border px-[10px] py-[6px] font-body text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200",
                      teamCategory === c
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-hair text-grey hover:border-orange hover:text-orange",
                    ].join(" ")}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label htmlFor="team-msg" className="sr-only">
                The update
              </label>
              <textarea
                id="team-msg"
                rows={3}
                value={teamBody}
                onChange={(e) => setTeamBody(e.target.value)}
                placeholder="What happened"
                className="mt-[12px] w-full resize-y border border-hair bg-transparent px-[12px] py-[10px] font-body text-[14px] text-ink caret-orange transition-colors duration-300 placeholder:text-grey/60 focus:border-orange"
              />
              <button
                type="button"
                onClick={postTeamUpdate}
                disabled={!teamBody.trim()}
                className="mt-[12px] bg-charcoal px-[22px] py-[12px] font-display text-[13.5px] font-medium tracking-[0.02em] text-cream transition-opacity duration-300 disabled:opacity-40"
              >
                Post to {horse?.name}&apos;s feed
              </button>
            </>
          )}
        </section>

        {/* The feed */}
        <section aria-label={`${horse?.name}'s feed`} className="border border-hair bg-white/40 p-[clamp(18px,3vw,26px)]">
          <div className="flex items-baseline justify-between gap-[12px] border-b border-hair pb-[12px]">
            <p className="font-display text-[16px] font-semibold text-charcoal">
              {horse?.name}
            </p>
            <p className="font-body text-[11.5px] text-grey">
              {horse?.livery} · owner {horse?.owner}
            </p>
          </div>
          <ul>
            {feed.map((u) => (
              <li key={u.id} className="border-b border-hair py-[14px] last:border-b-0">
                <div className="flex items-center gap-[10px]">
                  <span
                    className={[
                      "border px-[7px] py-[2px] font-body text-[9.5px] font-semibold uppercase tracking-[0.16em]",
                      u.fromOwner
                        ? "border-orange text-orange"
                        : "border-hair text-grey",
                    ].join(" ")}
                  >
                    {u.fromOwner ? "From the owner" : u.category}
                  </span>
                  <span className="font-body text-[11px] text-grey">
                    {relativeDay(u.daysAgo)}
                  </span>
                </div>
                <p className="mt-[8px] font-body text-[14px] leading-[1.65] text-ink">
                  {u.body}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
