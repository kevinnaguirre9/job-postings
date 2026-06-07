import { test } from '@japa/runner'

test.group('Create Candidate controller', () => {
  test('should return 201 http status code when creating candidate', async ({ client }) => {

    const response = await client.post('/candidates').json({
      "uuid": "c0f8b29b-840e-4118-a9cd-15d07144a4a8",
      "first_name": "Philip",
      "last_name": "McLaren",
      "age": 21,
      "residence_country": "EC"
    })

    response.assertStatus(201);
  })

  test('should return 400 http status code when creating candidate', async ({ client }) => {

    const response = await client.post('/candidates').json({
      "uuid": "c0f8b29b-840e-4118-a9cd-15d07144a4a8",
      "first_name": "Philip",
      "last_name": "McLaren",
      "age": 21,
    })

    response.assertStatus(422);
  })
})