# Error Handling

Errors should explain what happened and what the user can do next without exposing stack traces.

Not found: provide a route back. Invalid input: identify what needs correction. Network failure: offer retry when safe. Empty content: distinguish an empty result from a loading failure.

Never log credentials or sensitive user data.