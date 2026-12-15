# KET Authentic Tests

This library contains Reading Part 1 from Tests 1–30 of the supplied PDF.
The PDF did not include an answer key; the answers were derived by reading the
questions. Review them against an official key before using scores for formal
assessment. No Trainer tests are included.
For Test 18, question 5, the source also makes option B plausible; option C
is the single scored answer at the teacher's direction.

For each test, add a unique slug and visible name to `a2-key_authentic-tests_manifest.json`:

```json
{
  "tests": [
    { "id": "test-1", "name": "Test 1" },
    { "id": "test-2", "name": "Test 2" }
  ]
}
```

Save the source files as `a2-key_authentic-tests_test-1_reading.json` and
`a2-key_authentic-tests_test-1_listening.json` in this directory. Either skill
file may be omitted. Use the same schema as the existing KET reading and
listening JSON: `type` is `reading-test` or `listening-test`, and `parts` is an
array of complete Part objects titled `Part 1` through `Part 5`. Keep the
passage, all questions, answers, images and audio with their Part. Repeat for
each test ID. The app displays only Parts whose files are present and valid.

Teacher assignment links store `test-id:skill:part-number` identifiers so
adding new tests does not change previously assigned links. Removing or
renaming a source Part invalidates links that refer to it.
