require 'json'
require 'rack/test'
require 'cucumber/rails'

World(Rack::Test::Methods)

Given('I make a POST request to {string} with:') do |endpoint, json_string|
  @response = post(endpoint, JSON.parse(json_string))
end

Given('there are {int} users in the system') do |count|
  count.times do |i|
    User.create!(name: "User #{i + 1}", email: "user#{i + 1}@example.com")
  end
end

Given('there is a user with name {string} and email {string}') do |name, email|
  @user = User.create!(name: name, email: email)
end

When('I make a GET request to {string}') do |endpoint|
  @response = get(endpoint)
end

When('I make a DELETE request to {string} for that user') do |endpoint|
  endpoint = endpoint.gsub(':id', @user.id.to_s)
  @response = delete(endpoint)
end

Then('the response status should be {string}') do |status_code|
  expect(@response.status).to eq(status_code.to_i)
end

Then('the response should contain a user with name {string}') do |name|
  json_response = JSON.parse(@response.body)
  expect(json_response['name']).to eq(name)
end

Then('the response should contain a user with email {string}') do |email|
  json_response = JSON.parse(@response.body)
  expect(json_response['email']).to eq(email)
end

Then('the response should contain {int} users') do |count|
  json_response = JSON.parse(@response.body)
  expect(json_response.length).to eq(count)
end

Then('the user should be deleted') do
  expect(User.find_by(id: @user.id)).to be_nil
end

# Helper methods
def post(path, data)
  Rack::Test::Session.new(Rails.application).post(path, data.to_json, { 'CONTENT_TYPE' => 'application/json' })
end

def get(path)
  Rack::Test::Session.new(Rails.application).get(path)
end

def delete(path)
  Rack::Test::Session.new(Rails.application).delete(path)
end

Before do
  User.destroy_all
end


