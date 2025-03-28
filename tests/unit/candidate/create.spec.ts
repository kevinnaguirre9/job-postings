import { Candidate } from '#domain/candidate/candidate';
import { CreateCandidateCommandMother } from '#tests/unit/candidate/object-mother';
import { test } from '@japa/runner'

test.group('Candidate create', () => {
  test('should create candidate model', async ({ expect }) => {

    //1. Arrange
    const command = new CreateCandidateCommandMother().get();

    //2. Act
    const candidate = await Candidate.createNew(command);

    //3. Assert
    expect(command.uuid).toEqual(candidate.uuid);
  })

  test('should validate candidate details', async ({ expect }) => {

    //3. Assert
    expect(async () => {

      //1. Arrange
      const command = new CreateCandidateCommandMother({age: "1de"}).get();

      //2. Act
      await Candidate.createNew(command);


    } ).rejects.toThrow("Validation failure");
  })
})