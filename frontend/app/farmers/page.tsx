"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Pagination from "@/components/ui/Pagination";
import Table from "@/components/ui/Table";
import { formatDate } from "@/lib/format";
import { fetchFarmers, setPage, setSearch } from "@/store/farmersSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

/// Çiftçi listesi: arama, sayfalama, yükleniyor, boş veri ve hatalarla.
export default function FarmersPage() {
  const dispatch = useAppDispatch();
  const { items, totalCount, page, pageSize, search, status, error } = useAppSelector(
    (state) => state.farmers,
  );
  // Store'daki çiftçi verilerini okut

  const [searchText, setSearchText] = useState(search);
  // Arama kutusuna yazılan metin. Ara düğmesine basılana kadar sadece bu bileşende durur

  useEffect(() => {
    dispatch(fetchFarmers({ search: search || undefined, page, pageSize }));
  }, [dispatch, search, page, pageSize]);
  // Arama metni sayfa ya da sayfa boyutu her değiştiğinde liste yeniden getirilir
  // search || undefined: boş arama metnini adrese hiç eklememek için

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Formun sayfayı yenilemesini engeller
    dispatch(setSearch(searchText.trim()));
  }

  function handleClear() {
    setSearchText("");
    dispatch(setSearch(""));
  }

  function handleRetry() {
    dispatch(fetchFarmers({ search: search || undefined, page, pageSize }));
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  // total sayfa sayısı en az 1 olsun ki boş listede "Sayfa 1 / 0" yazmasın

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Çiftçiler</h1>

      <form onSubmit={handleSearch} className="mb-4 flex flex-wrap items-end gap-2">
        <div className="w-full max-w-sm">
          <Input
            label="Ara"
            value={searchText}
            onChange={setSearchText}
            placeholder="Ad, bölge veya telefon"
          />
        </div>
        <Button type="submit">Ara</Button>
        <Button variant="secondary" onClick={handleClear}>
          Temizle
        </Button>
      </form>

      {status === "loading" && <Alert type="info" message="Çiftçiler yükleniyor..." />}

      {status === "failed" && (
        <div className="space-y-3">
          <Alert type="error" message={error ?? "Bir hata oluştu."} />
          <Button variant="secondary" onClick={handleRetry}>
            Tekrar dene
          </Button>
        </div>
      )}

      {status === "succeeded" && items.length === 0 && (
        <Alert
          type="info"
          message={
            search
              ? "Aramanızla eşleşen çiftçi bulunamadı."
              : "Henüz kayıtlı çiftçi yok."
          }
        />
      )}

      {status === "succeeded" && items.length > 0 && (
        <>
          <Table headers={["Ad Soyad", "Kimlik No", "Telefon", "Bölge", "İlçe", "Kayıt Tarihi"]}>
            {items.map((farmer) => (
              <tr key={farmer.id}>
                <td className="px-4 py-3 font-medium">{farmer.fullName}</td>
                <td className="px-4 py-3">{farmer.nationalId}</td>
                <td className="px-4 py-3">{farmer.phoneNumber}</td>
                <td className="px-4 py-3">{farmer.region}</td>
                <td className="px-4 py-3">{farmer.district}</td>
                <td className="px-4 py-3">{formatDate(farmer.createdAt)}</td>
              </tr>
            ))}
          </Table>
          <Pagination
            page={page}
            totalPages={totalPages}
            totalCount={totalCount}
            onPageChange={(newPage) => dispatch(setPage(newPage))}
          />
        </>
      )}
    </div>
  );
  // status değerine göre hangi bölümün görüneceği belirlenir: yükleniyor, hata, boş liste ya da tablo
}