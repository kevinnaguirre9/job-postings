import { Candidate } from '#domain/candidate/candidate';
import app from '@adonisjs/core/services/app';
import { test } from '@japa/runner'
import { CreateCandidateCommandMother } from './object-mother.js';
import { CreateCandidateHandler } from '#features/candidate/create/create-candidate.handler';

test.group('Candidate handler', () => {
  test('should create candidate', async ({ assert }) => {

      //1. Arrange
      const command = new CreateCandidateCommandMother().get();

      //2. Act
      const handler = await app.container.make(CreateCandidateHandler);
      
      await handler.handle(command);

      //3. Assert
      const candidate = await Candidate.findBy('uuid', command.uuid);
      
      assert.equal(command.uuid, candidate?.uuid);
  })
})