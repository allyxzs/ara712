.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara712 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara712 demo

grafico:
	./bin/ara712 grafico assets/grafico.svg

serve:
	./bin/ara712 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara712 grafico /tmp/ara712-grafico-check.svg
	diff assets/grafico.svg /tmp/ara712-grafico-check.svg
	./bin/ara712 demo > /dev/null

clean:
	rm -rf node_modules dist
