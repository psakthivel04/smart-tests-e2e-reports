from behave import given, then


@given("I have {a:d} and {b:d}")
def step_have(context, a, b):
    context.total = a + b


@then("the sum is {expected:d}")
def step_sum(context, expected):
    assert context.total == expected
