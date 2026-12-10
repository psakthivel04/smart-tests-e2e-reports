use strict;
use warnings;
use Test::More tests => 3;

is(1 + 2, 3, 'adds');
is(1 + 2, 4, 'fails on purpose');
SKIP: {
  skip 'skipped on purpose', 1;
  is(1, 1, 'is skipped');
}
