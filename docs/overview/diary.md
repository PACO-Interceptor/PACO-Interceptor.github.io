# Project diary

How the interceptor is taking shape, step by step: simulation, hardware builds and tests. The full posts, with more photos and videos, are on LinkedIn (links at the end).

## Meet Paco

The interceptor is assembled and ready for its first flight tests.

![The PACO interceptor on the workbench, with its battery strapped on top](/diary/meet-paco.webp)

## Things don't always go as planned

Not every test ends well: this one left the interceptor with a broken arm. Testing goes step by step precisely so that failures like this one cost parts, not the project. See the [test plan](/overview/testing).

![The interceptor with one broken arm](/diary/crash.webp)

## Proportional navigation, continued

A follow-up to the post on the proportional navigation law:

$$
a = N \, V_c \, \dot{\lambda}
$$

- $a$: commanded acceleration.
- $\dot{\lambda}$: line-of-sight (LOS) rate between interceptor and target.
- $V_c$: closing velocity.
- $N$: navigation gain.

The law commands an acceleration that corrects the path whenever the LOS rate drifts from zero. $N$ sets how aggressively the interceptor corrects its heading; it is usually kept between 3 and 5 because of the vehicle's structural limits (`3.5` in the code).

This is also why the PN mode falls back to pure pursuit at close range (below `7 m`): very close to the target, a small change in its trajectory makes the LOS rate spike, and the resulting acceleration command has to be capped. More in [Guidance](/subsystems/guidance).

## Posts on LinkedIn

- [Post 1](https://lnkd.in/p/e_cizVQE)
- [Post 2](https://lnkd.in/p/eADevCqU)
- [Post 3](https://lnkd.in/p/eg6E5r9C)
- [Post 4](https://lnkd.in/p/en3ThjSb)
