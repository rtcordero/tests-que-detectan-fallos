from hypothesis import given, strategies as st

from cuenta import dividir_cuenta


@given(
    total=st.integers(min_value=0, max_value=1_000_000),
    personas=st.integers(min_value=1, max_value=20),
)
def test_las_partes_suman_exactamente_el_total(total, personas):
    assert sum(dividir_cuenta(total, personas)) == total
