package gotests

import "testing"

func TestAdd(t *testing.T) {
	if Add(1, 2) != 3 {
		t.Fatal("bad add")
	}
}

// Subtests exercise the go-test parser's "TestName/sub" splitting.
func TestDiv(t *testing.T) {
	cases := map[string]struct{ a, b, want int }{
		"even":      {4, 2, 2},
		"odd_floor": {5, 2, 2},
		"wrong":     {6, 3, 99}, // intentionally fails
	}
	for name, c := range cases {
		t.Run(name, func(t *testing.T) {
			if got := Div(c.a, c.b); got != c.want {
				t.Fatalf("got %d want %d", got, c.want)
			}
		})
	}
}

func TestSkipped(t *testing.T) { t.Skip("skipped on purpose") }
