# Delayed async override

Run these commands from this directory on Linux with Node 24 and Python 3.12.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install jsii==1.145.0
npm install --no-save jsii@7.1.3 jsii-pacmak@1.145.0 jsii-rosetta@7.1.4 @types/node@25
npx jsii
npx jsii-pacmak -t python --code-only
PYTHONPATH=dist/python/src python demo.py
```

The assertion should pass. With Python jsii 1.145.0, the process exits with `json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)` while reading the response to `self.provider.end(...)`, then `BrokenPipeError` on shutdown.
