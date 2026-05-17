# Reflection — Daily Affirmations & Motivation (Aura)

## What Was Easy?

The UI work came together faster than I expected. Once I had the color palette locked in — deep violet background, purple accent, gold highlights — the visual direction felt consistent and I could move quickly. Building the onboarding flow was also fairly smooth because the logic was simple: collect a name, pick some goals, pick a reminder time, done. React Native's Animated API and Reanimated made the step transitions feel polished without a lot of extra code.

Setting up the data layer with AsyncStorage was straightforward too. I kept the whole auth model offline-first from the start, which removed a lot of complexity. No tokens to manage, no network calls to handle, no edge cases around expired sessions. Everything lives on the device and syncs nothing. For an affirmations app that doesn't need accounts, that was absolutely the right call.

## What Was Difficult?

The Metro bundler on Windows was genuinely painful. The file watcher kept crashing with a "Failed to construct transformer" error that took a while to diagnose. It turned out to be a hardcoded 4-minute timeout inside `metro-file-map/src/Watcher.js` — on a large project on Windows, the file system watch setup takes longer than that, so Metro would just give up and die. Patching it to 10 minutes fixed the issue, but finding it required reading deep into Metro internals, not typical app-level debugging.

Import management was another headache. Because I was iterating quickly across many files, it was easy for imports to get out of sync — things I removed that were still referenced in JSX, or things I thought I cleaned up that were actually still needed in the stylesheet. The `APP_TAGLINE` crash, the missing `SlideOutLeft`, the `ACCENT_DIM` in the calendar — all of them were the same class of bug: silent removal during refactoring, runtime crash when the variable was evaluated. It's the kind of thing TypeScript should catch, but the bundler error messages weren't always clear about which file was the source.

The web sign-out was also a subtle one. `Alert.alert` on React Native Web just calls `window.alert()` under the hood, which doesn't support multiple buttons. So the confirmation dialog would appear, the user would click OK... and nothing would happen. No error, no feedback — just silence. Switching to `window.confirm()` for web fixed it, but it took reproducing the exact behavior to realize the platform gap.

## What Would I Do Differently?

I would run a TypeScript check (`tsc --noEmit`) more frequently during development instead of waiting for the bundler to surface errors. Half of the runtime crashes I dealt with would have been caught immediately as compile-time type errors. The feedback loop of "edit → save → wait for bundle → crash → read error → trace back to root cause" is slow. A quick type check after each batch of changes would have cut debug time significantly.

I would also set up the Metro watcher patch as part of the initial project setup, not as a reactive fix. On any Windows machine with a large Expo project, that timeout will hit. Making it part of the bootstrap script from day one avoids the confusion entirely.

For import hygiene, I'd lean on ESLint's `no-unused-vars` rule being enforced in CI from the start. Unused imports in React Native don't cause warnings — they just silently bundle dead code until something breaks. A stricter lint setup catches that before it becomes a runtime issue.

## What Did I Learn?

The biggest takeaway is that platform differences in React Native are often invisible until they're not. Things like `Alert.alert`, `DeviceEventEmitter`, or even how Metro resolves modules — they all behave slightly differently on web versus iOS versus Android, and the gaps aren't always documented clearly. Testing on the actual target platform early (in this case, web) would have surfaced the sign-out bug on day one instead of at the end.

I also learned to trust offline-first architecture more. The instinct with mobile apps is to reach for a backend, but for a personal-use affirmations app, local AsyncStorage with simple event-based state is more reliable, faster to build, and better for privacy. You don't need a server to build something that works well.

Finally, debugging Metro bundler issues taught me that build tools are just software too — they have bugs, hardcoded limits, and platform-specific quirks. When the framework itself is the problem, you sometimes have to go read the source code. That's uncomfortable but it's a useful skill to practice.
