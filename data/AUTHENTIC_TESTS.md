# KET Authentic Tests

This library contains Reading Parts 1–5 from Tests 1–55 of the supplied PDFs,
with the answers checked against the supplied `ANSWER KEY (55 TESTS).docx`.
The 55 tests contain 1,650 scored Reading questions in total. Alternative
one-word answers in Part 5 are accepted where the answer key provides them.
Test 18, question 5, scores option C as directed by the teacher and confirmed
by the answer key. The printed worked example in Test 30, Part 5, has a
duplicate "to"; the displayed sentence has been corrected.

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
