-- v9: a listing cannot be sold for NT$0. "not valid" leaves old rows untouched and checks every new insert or update.
alter table public.listings drop constraint if exists listings_price_positive;
alter table public.listings add constraint listings_price_positive check (price >= 1) not valid;
