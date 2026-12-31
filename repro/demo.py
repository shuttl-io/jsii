from late_callback import Example

class Child(Example):
    def value(self):
        return 42

assert Child().run() == 42
