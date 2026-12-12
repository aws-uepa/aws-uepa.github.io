# Update the team

Each person has a `.yaml` file and a photo in `src/content/team`.

1. Prepare a square photo, with the face in the center:

   ```sh
   npm run photo -- ~/Downloads/photo.jpg src/content/team/first-last.jpg
   ```

2. Create `first-last.yaml`:

   ```yaml
   name: First Last
   order: 7                      # position on the page
   role: { pt: Marketing, en: Marketing }
   photo: ./first-last.jpg
   certifications: [CLF]         # remove when there are none
   links:                        # all optional
     linkedin: https://www.linkedin.com/in/user/
     github: https://github.com/user
     builderCenter: https://builder.aws.com/community/@user
   ```

`certifications` accepts `CLF`, `AIF`, `SAA` and `eJPT`. To include another one, add its code and name to `src/lib/catalog.ts` and its badge to `src/assets/certs` and `src/views/Team.astro`.

The number of certified people in `src/data/site.yaml` also counts those outside the team. Update it too, with the date.

To remove someone, delete both files. Ask for permission before publishing a photo or a profile.
